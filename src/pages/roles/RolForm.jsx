// src/pages/roles/RolForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchRolById, createRol, updateRol } from '../../api/rolService';
import StyledForm from '../../components/StyledForm';
import Button from '../../components/Button';
import useApi from '../../hooks/useApi';
import toast from 'react-hot-toast';

const RolForm = () => {
  const [formData, setFormData] = useState({
    idrol: '',
    nombre: '',
    descripcion: ''
  });
  const [isEdit, setIsEdit] = useState(false);
  const { loading, apiCall } = useApi();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      cargarRol(id);
    }
  }, [id]);

  const cargarRol = async (id) => {
    try {
      const rol = await apiCall(() => fetchRolById(id));
      setFormData({
        idrol: rol.idrol,
        nombre: rol.nombre,
        descripcion: rol.descripcion || ''
      });
    } catch (error) {
      console.error('Error cargando rol:', error);
      toast.error('Error cargando datos del rol');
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
    
    if (!formData.idrol || !formData.nombre) {
      toast.error('ID de rol y nombre son requeridos');
      return;
    }

    try {
      if (isEdit) {
        await apiCall(() => updateRol(formData.idrol, formData));
        toast.success('Rol actualizado exitosamente');
      } else {
        await apiCall(() => createRol(formData));
        toast.success('Rol creado exitosamente');
      }
      
      navigate('/admin/roles');
    } catch (error) {
      console.error('Error guardando rol:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <StyledForm
        title={isEdit ? 'Editar Rol' : 'Crear Rol'}
        onSubmit={handleSubmit}
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ID de Rol *
          </label>
          <input
            type="text"
            name="idrol"
            value={formData.idrol}
            onChange={handleChange}
            required
            disabled={isEdit}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
            placeholder="Ej: ADMIN, DOCTOR, RECEPCIONISTA"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre del Rol *
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ej: Administrador, Doctor, Recepcionista"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción
          </label>
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe las responsabilidades y permisos de este rol..."
          />
        </div>

        <div className="flex justify-end space-x-4 pt-4">
          <Button
            type="button"
            variant="cancelar"
            onClick={() => navigate('/admin/roles')}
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

export default RolForm;
