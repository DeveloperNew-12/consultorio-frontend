// src/api/usuarioService.js
import api from './axiosConfig';

export const usuarioService = {
  // CRUD básico
  getAll: async () => {
    const response = await api.get('/usuarios/usuarios/');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/usuarios/usuarios/${id}/`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/usuarios/usuarios/', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/usuarios/usuarios/${id}/`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/usuarios/usuarios/${id}/`);
    return response.data;
  },

  // Funcionalidades especiales
  getActivos: async () => {
    const response = await api.get('/usuarios/usuarios/activos/');
    return response.data;
  },

  cambiarEstado: async (id, estado) => {
    const response = await api.post(`/usuarios/usuarios/${id}/cambiar_estado/`, {
      estado,
    });
    return response.data;
  },
};
