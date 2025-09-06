import api from './api';

// Servicio para agregar el token a las requests autenticadas
export const createAuthenticatedRequest = (token: string) => {
  return {
    get: (url: string) => api.get(url, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    post: (url: string, data: any) => api.post(url, data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    patch: (url: string, data: any) => api.patch(url, data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    delete: (url: string) => api.delete(url, {
      headers: { Authorization: `Bearer ${token}` }
    }),
  };
};

// Authentication service (sin token necesario)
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

// Tours service factory (requiere token)
export const createTourService = (token: string) => {
  const authRequest = createAuthenticatedRequest(token);
  
  return {
    findAll: async () => {
      const response = await authRequest.get('/tours');
      return response.data;
    },
    findOne: async (id: number) => {
      const response = await authRequest.get(`/tours/${id}`);
      return response.data;
    },
    create: async (tourData: any) => {
      const response = await authRequest.post('/tours', tourData);
      return response.data;
    },
    update: async (id: number, tourData: any) => {
      const response = await authRequest.patch(`/tours/${id}`, tourData);
      return response.data;
    },
    remove: async (id: number) => {
      const response = await authRequest.delete(`/tours/${id}`);
      return response.data;
    },
  };
};
