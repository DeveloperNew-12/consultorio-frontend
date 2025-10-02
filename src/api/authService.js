// src/api/authService.js
import axios from 'axios';

// Instancia de Axios con la base de tu backend
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Login con JWT
export const login = async (username, password) => {
  try {
    const response = await apiClient.post('auth/token/', {
      username,
      password,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al iniciar sesión.');
  }
};

// Refresh token
export const refreshToken = async (refresh) => {
  try {
    const response = await apiClient.post('auth/token/refresh/', {
      refresh,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error al renovar el token.');
  }
};

// Login personalizado del sistema
export const loginCustom = async (correo, contrasena) => {
  try {
    const response = await apiClient.post('usuarios/usuarios/login/', {
      correo,
      contrasena,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al iniciar sesión.');
  }
};

// Logout personalizado
export const logoutCustom = async (sesionId) => {
  try {
    const response = await apiClient.post('usuarios/usuarios/logout/', {
      sesion_id: sesionId,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error al cerrar sesión.');
  }
};
