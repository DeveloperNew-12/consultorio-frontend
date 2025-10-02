// src/hooks/useAuth.js
import { useState, useEffect } from "react";
import axios from "axios";

/**
 * @param {string} token
 * @returns {object|null} 
 */
function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Error al decodificar el token:", e);
    return null;
  }
}

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    setError("");
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const baseUrl = apiUrl && apiUrl.endsWith('/') ? apiUrl : `${apiUrl}/`;
      
      console.log('Intentando login en:', `${baseUrl}auth/token/`);
      console.log('Con credenciales:', { username, password: '***' });
      
      const response = await axios.post(`${baseUrl}auth/token/`, {
        username,
        password,
      });
      
      console.log('Respuesta del servidor:', response.data);
      
      const { access, refresh } = response.data;

      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);
      
      localStorage.setItem("username", username);
      console.log(`Nombre de usuario '${username}' guardado en localStorage.`);
      
      const userData = parseJwt(access);
      console.log("Datos decodificados del token:", userData);
      
      if (userData && userData.role) {
        localStorage.setItem("userRole", userData.role);
      } else if (userData && userData.groups && userData.groups.length > 0) {
        localStorage.setItem("userRole", userData.groups[0]);
      }

      setIsAuthenticated(true);
      return true; 
    } catch (err) {
      console.error('Error en login:', err);
      console.error('Error response:', err.response?.data);
      console.error('Error status:', err.response?.status);
      
      if (err.response?.status === 401) {
        setError("Usuario o contraseña incorrectos");
      } else if (err.response?.status === 400) {
        setError("Datos de entrada inválidos");
      } else if (err.code === 'NETWORK_ERROR' || err.message.includes('Network Error')) {
        setError("Error de conexión. Verifica que el servidor esté ejecutándose");
      } else {
        setError(`Error: ${err.response?.data?.detail || err.message}`);
      }
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("username");
    localStorage.removeItem("userRole");
    setIsAuthenticated(false);
  };

  return { login, logout, loading, error, isAuthenticated };
}
