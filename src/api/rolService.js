// src/api/rolService.js
import axios from 'axios';

// Instancia de Axios con la base de tu backend
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Interceptor para añadir token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Obtener todos los roles
export const fetchAllRoles = async () => {
  try {
    const response = await apiClient.get('usuarios/roles/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener los roles.');
  }
};

// Obtener un rol por ID
export const fetchRolById = async (rolId) => {
  try {
    const response = await apiClient.get(`usuarios/roles/${rolId}/`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener el rol.');
  }
};

// Crear un rol nuevo
export const createRol = async (rolData) => {
  try {
    const response = await apiClient.post('usuarios/roles/', rolData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al crear el rol.');
  }
};

// Actualizar un rol
export const updateRol = async (rolId, rolData) => {
  try {
    const response = await apiClient.put(`usuarios/roles/${rolId}/`, rolData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al actualizar el rol.');
  }
};

// Eliminar un rol
export const deleteRol = async (rolId) => {
  try {
    await apiClient.delete(`usuarios/roles/${rolId}/`);
  } catch (error) {
    throw new Error('Error al eliminar el rol.');
  }
};
