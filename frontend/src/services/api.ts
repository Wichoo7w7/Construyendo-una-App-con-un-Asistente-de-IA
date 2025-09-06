import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

// Authentication service
export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  register: async (userData: any) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
};

// Tours service
export const tourService = {
  findAll: async () => {
    const response = await api.get('/tours');
    return response.data;
  },
  findOne: async (id: number) => {
    const response = await api.get(`/tours/${id}`);
    return response.data;
  },
  create: async (tourData: any) => {
    const response = await api.post('/tours', tourData);
    return response.data;
  },
  update: async (id: number, tourData: any) => {
    const response = await api.patch(`/tours/${id}`, tourData);
    return response.data;
  },
  remove: async (id: number) => {
    const response = await api.delete(`/tours/${id}`);
    return response.data;
  },
};
