import api from './api';
import { Tour, CreateTourDto, UpdateTourDto } from '../types';

export const toursService = {
  // Obtener todos los tours
  getAll: async (): Promise<Tour[]> => {
    const response = await api.get<Tour[]>('/tours');
    return response.data;
  },

  // Obtener un tour por ID
  getById: async (id: number): Promise<Tour> => {
    const response = await api.get<Tour>(`/tours/${id}`);
    return response.data;
  },

  // Crear un nuevo tour
  create: async (tourData: CreateTourDto): Promise<Tour> => {
    const response = await api.post<Tour>('/tours', tourData);
    return response.data;
  },

  // Actualizar un tour
  update: async (id: number, tourData: UpdateTourDto): Promise<Tour> => {
    const response = await api.patch<Tour>(`/tours/${id}`, tourData);
    return response.data;
  },

  // Eliminar un tour
  delete: async (id: number): Promise<void> => {
    await api.delete(`/tours/${id}`);
  },
};
