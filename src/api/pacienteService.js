// src/api/pacienteService.js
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

// Obtener todos los pacientes
export const fetchAllPacientes = async () => {
  try {
    const response = await apiClient.get('pacientes/pacientes/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener los pacientes.');
  }
};

// Obtener un paciente por ID
export const fetchPacienteById = async (pacienteId) => {
  try {
    const response = await apiClient.get(`pacientes/pacientes/${pacienteId}/`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener el paciente.');
  }
};

// Crear un paciente nuevo
export const createPaciente = async (pacienteData) => {
  try {
    const response = await apiClient.post('pacientes/pacientes/', pacienteData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al crear el paciente.');
  }
};

// Actualizar un paciente
export const updatePaciente = async (pacienteId, pacienteData) => {
  try {
    const response = await apiClient.put(`pacientes/pacientes/${pacienteId}/`, pacienteData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al actualizar el paciente.');
  }
};

// Eliminar un paciente
export const deletePaciente = async (pacienteId) => {
  try {
    await apiClient.delete(`pacientes/pacientes/${pacienteId}/`);
  } catch (error) {
    throw new Error('Error al eliminar el paciente.');
  }
};

// Buscar paciente por CI
export const searchPacienteByCI = async (ci) => {
  try {
    const response = await apiClient.get(`pacientes/pacientes/buscar_por_ci/?ci=${ci}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al buscar el paciente por CI.');
  }
};

// Obtener todas las historias clínicas
export const fetchAllHistorias = async () => {
  try {
    const response = await apiClient.get('pacientes/historias/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las historias clínicas.');
  }
};

// Obtener una historia clínica por ID
export const fetchHistoriaById = async (historiaId) => {
  try {
    const response = await apiClient.get(`pacientes/historias/${historiaId}/`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener la historia clínica.');
  }
};

// Crear una historia clínica nueva
export const createHistoria = async (historiaData) => {
  try {
    const response = await apiClient.post('pacientes/historias/', historiaData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al crear la historia clínica.');
  }
};

// Actualizar una historia clínica
export const updateHistoria = async (historiaId, historiaData) => {
  try {
    const response = await apiClient.put(`pacientes/historias/${historiaId}/`, historiaData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al actualizar la historia clínica.');
  }
};

// Eliminar una historia clínica
export const deleteHistoria = async (historiaId) => {
  try {
    await apiClient.delete(`pacientes/historias/${historiaId}/`);
  } catch (error) {
    throw new Error('Error al eliminar la historia clínica.');
  }
};

// Obtener todos los odontogramas
export const fetchAllOdontogramas = async () => {
  try {
    const response = await apiClient.get('pacientes/odontogramas/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener los odontogramas.');
  }
};

// Obtener un odontograma por ID
export const fetchOdontogramaById = async (odontogramaId) => {
  try {
    const response = await apiClient.get(`pacientes/odontogramas/${odontogramaId}/`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener el odontograma.');
  }
};

// Crear un odontograma nuevo
export const createOdontograma = async (odontogramaData) => {
  try {
    const response = await apiClient.post('pacientes/odontogramas/', odontogramaData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al crear el odontograma.');
  }
};

// Actualizar un odontograma
export const updateOdontograma = async (odontogramaId, odontogramaData) => {
  try {
    const response = await apiClient.put(`pacientes/odontogramas/${odontogramaId}/`, odontogramaData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al actualizar el odontograma.');
  }
};

// Eliminar un odontograma
export const deleteOdontograma = async (odontogramaId) => {
  try {
    await apiClient.delete(`pacientes/odontogramas/${odontogramaId}/`);
  } catch (error) {
    throw new Error('Error al eliminar el odontograma.');
  }
};
