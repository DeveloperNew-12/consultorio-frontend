// src/api/citaService.js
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

// Obtener todas las citas
export const fetchAllCitas = async () => {
  try {
    const response = await apiClient.get('citas/citas/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las citas.');
  }
};

// Obtener una cita por ID
export const fetchCitaById = async (citaId) => {
  try {
    const response = await apiClient.get(`citas/citas/${citaId}/`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener la cita.');
  }
};

// Crear una cita nueva
export const createCita = async (citaData) => {
  try {
    const response = await apiClient.post('citas/citas/', citaData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al crear la cita.');
  }
};

// Actualizar una cita
export const updateCita = async (citaId, citaData) => {
  try {
    const response = await apiClient.put(`citas/citas/${citaId}/`, citaData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al actualizar la cita.');
  }
};

// Eliminar una cita
export const deleteCita = async (citaId) => {
  try {
    await apiClient.delete(`citas/citas/${citaId}/`);
  } catch (error) {
    throw new Error('Error al eliminar la cita.');
  }
};

// Obtener citas de hoy
export const fetchCitasHoy = async () => {
  try {
    const response = await apiClient.get('citas/citas/hoy/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las citas de hoy.');
  }
};

// Obtener citas próximas
export const fetchCitasProximas = async () => {
  try {
    const response = await apiClient.get('citas/citas/proximas/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las citas próximas.');
  }
};

// Obtener citas por fecha
export const fetchCitasPorFecha = async (fecha) => {
  try {
    const response = await apiClient.get(`citas/citas/por_fecha/?fecha=${fecha}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las citas por fecha.');
  }
};

// Obtener citas por estado
export const fetchCitasPorEstado = async (estado) => {
  try {
    const response = await apiClient.get(`citas/citas/por_estado/?estado=${estado}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las citas por estado.');
  }
};

// Obtener citas por odontólogo
export const fetchCitasPorOdontologo = async (odontologoId) => {
  try {
    const response = await apiClient.get(`citas/citas/por_odontologo/?odontologo=${odontologoId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las citas por odontólogo.');
  }
};

// Obtener citas por paciente
export const fetchCitasPorPaciente = async (pacienteId) => {
  try {
    const response = await apiClient.get(`citas/citas/por_paciente/?paciente=${pacienteId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las citas por paciente.');
  }
};

// Obtener estadísticas de citas
export const fetchEstadisticasCitas = async () => {
  try {
    const response = await apiClient.get('citas/citas/estadisticas/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las estadísticas de citas.');
  }
};

// Confirmar una cita
export const confirmarCita = async (citaId) => {
  try {
    const response = await apiClient.post(`citas/citas/${citaId}/confirmar/`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error al confirmar la cita.');
  }
};

// Cancelar una cita
export const cancelarCita = async (citaId, motivo) => {
  try {
    const response = await apiClient.post(`citas/citas/${citaId}/cancelar/`, {
      motivo,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error al cancelar la cita.');
  }
};

// Completar una cita
export const completarCita = async (citaId) => {
  try {
    const response = await apiClient.post(`citas/citas/${citaId}/completar/`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error al completar la cita.');
  }
};
