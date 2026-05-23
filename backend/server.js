const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

const JWT_KEY = 'app_secure_token_secret_2026';
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS resumes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT,
    fullName TEXT,
    email TEXT,
    phone TEXT,
    summary TEXT,
    skills TEXT,
    experience TEXT
  )`);
});

const sanitizeInput = (text) => {
  if (typeof text !== 'string') return text;
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
};

const checkAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'Access denied' });
  }

  jwt.verify(token, JWT_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.userId = decoded.id;
    req.username = decoded.username;
    next();
  });
};

app.post('/api/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Заповніть усі обовʼязкові поля' });
    }
    
    const cleanUsername = sanitizeInput(username.trim());
    const hash = await bcrypt.hash(password, 10);
    
    db.run(`INSERT INTO users (username, password) VALUES (?, ?)`, [cleanUsername, hash], function(err) {
      if (err) {
        return res.status(400).json({ error: 'Користувач із таким логіном уже зареєстрований' });
      }
      res.json({ success: true });
    });
  } catch (e) {
    res.status(500).json({ error: 'Помилка сервера при реєстрації' });
  }
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const cleanUsername = sanitizeInput(username.trim());
  
  db.get(`SELECT * FROM users WHERE username = ?`, [cleanUsername], async (err, user) => {
    if (err || !user) {
      return res.status(400).json({ error: 'Неправильне імʼя користувача або пароль' });
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Неправильне імʼя користувача або пароль' });
    }
    
    const accessToken = jwt.sign({ id: user.id, username: user.username }, JWT_KEY, { expiresIn: '24h' });
    res.json({ token: accessToken, username: user.username });
  });
});

app.get('/api/resumes', checkAuth, (req, res) => {
  db.all(`SELECT * FROM resumes WHERE user_id = ?`, [req.userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Помилка отримання даних з БД' });
    }
    res.json(rows);
  });
});

app.post('/api/resumes', checkAuth, (req, res) => {
  const { title, fullName, email, phone, summary, skills, experience } = req.body;
  
  const cleanData = [
    req.userId,
    sanitizeInput(title),
    sanitizeInput(fullName),
    sanitizeInput(email),
    sanitizeInput(phone),
    sanitizeInput(summary),
    sanitizeInput(skills),
    sanitizeInput(experience)
  ];
  
  db.run(
    `INSERT INTO resumes (user_id, title, fullName, email, phone, summary, skills, experience) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    cleanData,
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Помилка збереження резюме' });
      }
      res.json({ 
        id: this.lastID, 
        title: cleanData[1], 
        fullName: cleanData[2], 
        email: cleanData[3], 
        phone: cleanData[4], 
        summary: cleanData[5], 
        skills: cleanData[6], 
        experience: cleanData[7] 
      });
    }
  );
});

app.put('/api/resumes/:id', checkAuth, (req, res) => {
  const resumeId = req.params.id;
  const { title, fullName, email, phone, summary, skills, experience } = req.body;

  const cleanData = [
    sanitizeInput(title),
    sanitizeInput(fullName),
    sanitizeInput(email),
    sanitizeInput(phone),
    sanitizeInput(summary),
    sanitizeInput(skills),
    sanitizeInput(experience),
    resumeId,
    req.userId
  ];

  db.run(
    `UPDATE resumes 
     SET title = ?, fullName = ?, email = ?, phone = ?, summary = ?, skills = ?, experience = ?
     WHERE id = ? AND user_id = ?`,
    cleanData,
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Помилка оновлення резюме в базі даних' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Резюме не знайдено або у вас немає прав на його редагування' });
      }
      res.json({ 
        id: Number(resumeId), 
        title: cleanData[0], 
        fullName: cleanData[1], 
        email: cleanData[2], 
        phone: cleanData[3], 
        summary: cleanData[4], 
        skills: cleanData[5], 
        experience: cleanData[6] 
      });
    }
  );
});

app.delete('/api/resumes/:id', checkAuth, (req, res) => {
  db.run(`DELETE FROM resumes WHERE id = ? AND user_id = ?`, [req.params.id, req.userId], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Помилка видалення запису' });
    }
    res.json({ success: true });
  });
});

app.listen(5000, () => {
  console.log('Server started on port 5000');
});