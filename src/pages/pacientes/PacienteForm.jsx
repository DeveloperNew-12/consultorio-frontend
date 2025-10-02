// src/pages/pacientes/PacienteForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchPacienteById, createPaciente, updatePaciente } from '../../api/pacienteService';
import StyledForm from '../../components/StyledForm';
import Button from '../../components/Button';
import useApi from '../../hooks/useApi';
import toast from 'react-hot-toast';

const PacienteForm = () => {
  const [formData, setFormData] = useState({
    idpaciente: '',
    nombres: '',
    ci: '',
    fechanacimiento: '',
    sexo: 'M',
    direccion: '',
    telefono: '',
    correo: '',
    alergias: '',
    antecedentes: ''
  });
  const [isEdit, setIsEdit] = useState(false);
  const { loading, apiCall } = useApi();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      cargarPaciente(id);
    }
  }, [id]);

  const cargarPaciente = async (id) => {
    try {
      const paciente = await apiCall(() => fetchPacienteById(id));
      setFormData({
        idpaciente: paciente.idpaciente,
        nombres: paciente.nombres,
        ci: paciente.ci,
        fechanacimiento: paciente.fechanacimiento,
        sexo: paciente.sexo,
        direccion: paciente.direccion || '',
        telefono: paciente.telefono,
        correo: paciente.correo,
        alergias: paciente.alergias || '',
        antecedentes: paciente.antecedentes || ''
      });
    } catch (error) {
      console.error('Error cargando paciente:', error);
      toast.error('Error cargando datos del paciente');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.idpaciente || !formData.nombres || !formData.ci || !formData.telefono || !formData.correo) {
      toast.error('Los campos marcados con * son requeridos');
      return;
    }

    try {
      if (isEdit) {
        await apiCall(() => updatePaciente(formData.idpaciente, formData));
        toast.success('Paciente actualizado exitosamente');
      } else {
        await apiCall(() => createPaciente(formData));
        toast.success('Paciente creado exitosamente');
      }
      
      navigate('/admin/pacientes');
    } catch (error) {
      console.error('Error guardando paciente:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <StyledForm
        title={isEdit ? 'Editar Paciente' : 'Crear Paciente'}
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ID de Paciente *
            </label>
            <input
              type="text"
              name="idpaciente"
              value={formData.idpaciente}
              onChange={handleChange}
              required
              disabled={isEdit}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
              placeholder="Ej: PAC001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CI *
            </label>
            <input
              type="text"
              name="ci"
              value={formData.ci}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ej: 12345678"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombres Completos *
          </label>
          <input
            type="text"
            name="nombres"
            value={formData.nombres}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ej: Juan Carlos Pérez García"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha de Nacimiento *
            </label>
            <input
              type="date"
              name="fechanacimiento"
              value={formData.fechanacimiento}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sexo *
            </label>
            <select
              name="sexo"
              value={formData.sexo}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dirección
          </label>
          <textarea
            name="direccion"
            value={formData.direccion}
            onChange={handleChange}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Dirección completa del paciente"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teléfono *
            </label>
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ej: 77777777"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Correo Electrónico *
            </label>
            <input
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="paciente@email.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Alergias
          </label>
          <textarea
            name="alergias"
            value={formData.alergias}
            onChange={handleChange}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Lista de alergias conocidas del paciente"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Antecedentes Médicos
          </label>
          <textarea
            name="antecedentes"
            value={formData.antecedentes}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Antecedentes médicos relevantes del paciente"
          />
        </div>

        <div className="flex justify-end space-x-4 pt-4">
          <Button
            type="button"
            variant="cancelar"
            onClick={() => navigate('/admin/pacientes')}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="guardar"
            disabled={loading}
          >
            {loading ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear')}
          </Button>
        </div>
      </StyledForm>
    </div>
  );
};

export default PacienteForm;
