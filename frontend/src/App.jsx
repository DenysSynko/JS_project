import React, { useState, useEffect, useRef } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { authService, resumeService } from './api';

import Header from './components/Header';
import AuthCard from './components/AuthCard';
import Dashboard from './components/Dashboard';
import ResumeForm from './components/ResumeForm';
import PreviewModal from './components/PreviewModal';
import Footer from './components/Footer';
import ResumeTemplate from './components/ResumeTemplate';

export default function App() {
  const [page, setPage] = useState('login'); 
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(localStorage.getItem('username') || '');
  
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [authInput, setAuthInput] = useState({ username: '', password: '' });
  const [resumesList, setResumesList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const fileInputRef = useRef(null);
  const [formValues, setFormValues] = useState({
    title: '', fullName: '', email: '', phone: '', summary: '', skills: '', experience: ''
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('username', user);
      setPage('dashboard');
      loadResumes();
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      setResumesList([]);
    }
  }, [token]);

  const loadResumes = async () => {
    setIsLoading(true);
    try {
      const data = await resumeService.getAll();
      setResumesList(data);
    } catch (err) {
      toast.error("Не вдалося завантажити список резюме");
    } finally {
      setIsLoading(false);
    }
  };

  const submitAuth = async (e, mode) => {
    e.preventDefault();
    try {
      if (mode === 'register') {
        await authService.register(authInput);
        toast.success('Обліковий запис успішно створено!');
        setPage('login');
      } else {
        const data = await authService.login(authInput);
        setUser(data.username);
        setToken(data.token);
        toast.success('Успішний вхід!');
      }
      setAuthInput({ username: '', password: '' });
    } catch (err) {
      toast.error(err.response?.data?.error || 'Помилка авторизації');
    }
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9]{10,14}$/;
    if (!emailRegex.test(formValues.email)) {
      toast.error('Некоректний формат Email адреси');
      return false;
    }
    if (!phoneRegex.test(formValues.phone.replace(/\s+/g, ''))) {
      toast.error('Телефон повинен містити від 10 до 14 цифр');
      return false;
    }
    return true;
  };

  const saveResume = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      if (editingId) {
        await resumeService.update(editingId, formValues);
        toast.success('Резюме успішно оновлено!');
      } else {
        await resumeService.create(formValues);
        toast.success('Резюме збережено в БД');
      }
      resetForm();
      loadResumes();
      setPage('dashboard');
    } catch (err) {
      toast.error('Не вдалося зберегти зміни');
    }
  };

  const startEditResume = (item) => {
    setEditingId(item.id);
    setFormValues({
      title: item.title || '', fullName: item.fullName || '', email: item.email || '',
      phone: item.phone || '', summary: item.summary || '', skills: item.skills || '', experience: item.experience || ''
    });
    setPage('create');
  };

  const resetForm = () => {
    setEditingId(null);
    setFormValues({ title: '', fullName: '', email: '', phone: '', summary: '', skills: '', experience: '' });
  };

  const deleteResume = async (id) => {
    if (!window.confirm('Ви впевнені, що хочете видалити це резюме?')) return;
    try {
      await resumeService.delete(id);
      toast.success('Запис видалено');
      loadResumes();
    } catch (err) {
      toast.error('Помилка при видаленні');
    }
  };

  const exportToJSON = (item) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(item, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `resume_${item.title.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success('Конфігурацію експортовано');
  };

  const handleJsonImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        setFormValues({
          title: parsed.title || '', fullName: parsed.fullName || '', email: parsed.email || '',
          phone: parsed.phone || '', summary: parsed.summary || '', skills: parsed.skills || '', experience: parsed.experience || ''
        });
        setEditingId(null);
        setPage('create');
        toast.success('Дані успішно імпортовано!');
      } catch (err) {
        toast.error('Некоректний формат файлу JSON');
      }
      e.target.value = ''; 
    };
    reader.readAsText(file);
  };

  const openPrintWindow = (item) => {
    setSelectedResume(item);
    setTimeout(() => { window.print(); }, 300);
  };

  const logout = () => {
    setToken('');
    setUser('');
    setPage('login');
    toast.success('Ви вийшли з системи');
  };

  const filteredResumes = resumesList.filter(r => 
    (r.title?.toLowerCase() || '').includes(searchQuery.toLowerCase()) || 
    (r.fullName?.toLowerCase() || '').includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 print:bg-white print:min-h-0 ${
      darkMode ? 'bg-[#13141c] text-[#eff0fa]' : 'bg-[#f9f9ff] text-[#191c23]'
    }`}>
      <Toaster position="top-center" reverseOrder={false} />
      
      <Header 
        token={token} user={user} darkMode={darkMode} 
        toggleDarkMode={() => setDarkMode(!darkMode)} logout={logout} 
        setPage={setPage} resetForm={resetForm} 
      />

      <main className="flex-grow flex items-center justify-center p-6 print:p-0 print:block">
        {(page === 'login' || page === 'register') && (
          <AuthCard 
            page={page} authInput={authInput} setAuthInput={setAuthInput} 
            submitAuth={submitAuth} setPage={setPage} darkMode={darkMode} 
          />
        )}

        {page === 'dashboard' && (
          <Dashboard 
            darkMode={darkMode} searchQuery={searchQuery} setSearchQuery={setSearchQuery}
            fileInputRef={fileInputRef} handleJsonImport={handleJsonImport} resetForm={resetForm}
            setPage={setPage} isLoading={isLoading} filteredResumes={filteredResumes}
            exportToJSON={exportToJSON} startEditResume={startEditResume} deleteResume={deleteResume}
            openPrintWindow={openPrintWindow}
          />
        )}

        {page === 'create' && (
          <ResumeForm 
            darkMode={darkMode} editingId={editingId} formValues={formValues}
            setFormValues={setFormValues} saveResume={saveResume} resetForm={resetForm} setPage={setPage}
          />
        )}

        {selectedResume && (
          <div className="hidden print:block print:w-full">
            <ResumeTemplate data={selectedResume} isDark={darkMode} />
          </div>
        )}
      </main>

      <PreviewModal selectedResume={selectedResume} setSelectedResume={setSelectedResume} darkMode={darkMode} />
      
      <Footer darkMode={darkMode} />
    </div>
  );
}