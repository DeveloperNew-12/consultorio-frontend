// src/api/atencionService.js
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

// Obtener todos los tratamientos
export const fetchAllTratamientos = async () => {
  try {
    const response = await apiClient.get('atencion/tratamientos/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener los tratamientos.');
  }
};

// Obtener un tratamiento por ID
export const fetchTratamientoById = async (tratamientoId) => {
  try {
    const response = await apiClient.get(`atencion/tratamientos/${tratamientoId}/`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener el tratamiento.');
  }
};

// Crear un tratamiento nuevo
export const createTratamiento = async (tratamientoData) => {
  try {
    const response = await apiClient.post('atencion/tratamientos/', tratamientoData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al crear el tratamiento.');
  }
};

// Actualizar un tratamiento
export const updateTratamiento = async (tratamientoId, tratamientoData) => {
  try {
    const response = await apiClient.put(`atencion/tratamientos/${tratamientoId}/`, tratamientoData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al actualizar el tratamiento.');
  }
};

// Eliminar un tratamiento
export const deleteTratamiento = async (tratamientoId) => {
  try {
    await apiClient.delete(`atencion/tratamientos/${tratamientoId}/`);
  } catch (error) {
    throw new Error('Error al eliminar el tratamiento.');
  }
};

// Buscar tratamientos por nombre
export const searchTratamientosPorNombre = async (nombre) => {
  try {
    const response = await apiClient.get(`atencion/tratamientos/buscar_por_nombre/?nombre=${nombre}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al buscar tratamientos por nombre.');
  }
};

// Obtener todas las consultas
export const fetchAllConsultas = async () => {
  try {
    const response = await apiClient.get('atencion/consultas/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las consultas.');
  }
};

// Obtener una consulta por ID
export const fetchConsultaById = async (consultaId) => {
  try {
    const response = await apiClient.get(`atencion/consultas/${consultaId}/`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener la consulta.');
  }
};

// Crear una consulta nueva
export const createConsulta = async (consultaData) => {
  try {
    const response = await apiClient.post('atencion/consultas/', consultaData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al crear la consulta.');
  }
};

// Actualizar una consulta
export const updateConsulta = async (consultaId, consultaData) => {
  try {
    const response = await apiClient.put(`atencion/consultas/${consultaId}/`, consultaData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al actualizar la consulta.');
  }
};

// Eliminar una consulta
export const deleteConsulta = async (consultaId) => {
  try {
    await apiClient.delete(`atencion/consultas/${consultaId}/`);
  } catch (error) {
    throw new Error('Error al eliminar la consulta.');
  }
};

// Obtener consultas por fecha
export const fetchConsultasPorFecha = async (fecha) => {
  try {
    const response = await apiClient.get(`atencion/consultas/por_fecha/?fecha=${fecha}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las consultas por fecha.');
  }
};

// Obtener consultas por paciente
export const fetchConsultasPorPaciente = async (pacienteId) => {
  try {
    const response = await apiClient.get(`atencion/consultas/por_paciente/?paciente=${pacienteId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener las consultas por paciente.');
  }
};

// Obtener todos los procedimientos
export const fetchAllProcedimientos = async () => {
  try {
    const response = await apiClient.get('atencion/procedimientos/');
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener los procedimientos.');
  }
};

// Obtener un procedimiento por ID
export const fetchProcedimientoById = async (procedimientoId) => {
  try {
    const response = await apiClient.get(`atencion/procedimientos/${procedimientoId}/`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener el procedimiento.');
  }
};

// Crear un procedimiento nuevo
export const createProcedimiento = async (procedimientoData) => {
  try {
    const response = await apiClient.post('atencion/procedimientos/', procedimientoData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al crear el procedimiento.');
  }
};

// Actualizar un procedimiento
export const updateProcedimiento = async (procedimientoId, procedimientoData) => {
  try {
    const response = await apiClient.put(`atencion/procedimientos/${procedimientoId}/`, procedimientoData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(JSON.stringify(error.response.data));
    }
    throw new Error('Error de conexión al actualizar el procedimiento.');
  }
};

// Eliminar un procedimiento
export const deleteProcedimiento = async (procedimientoId) => {
  try {
    await apiClient.delete(`atencion/procedimientos/${procedimientoId}/`);
  } catch (error) {
    throw new Error('Error al eliminar el procedimiento.');
  }
};

// Obtener procedimientos por consulta
export const fetchProcedimientosPorConsulta = async (consultaId) => {
  try {
    const response = await apiClient.get(`atencion/procedimientos/por_consulta/?consulta=${consultaId}`);
    return response.data;
  } catch (error) {
    throw new Error('Error al obtener los procedimientos por consulta.');
  }
};
