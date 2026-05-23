import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: async (credentials) => {
    const response = await api.post('/register', credentials);
    return response.data;
  },
  login: async (credentials) => {
    const response = await api.post('/login', credentials);
    return response.data; 
  },
};

export const resumeService = {
  getAll: async () => {
    const response = await api.get('/resumes');
    return response.data; 
  },
  create: async (resumeData) => {
    const response = await api.post('/resumes', resumeData);
    return response.data;
  },
  update: async (id, resumeData) => {
    const response = await api.put(`/resumes/${id}`, resumeData);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/resumes/${id}`);
    return response.data;
  },
};

export default api;