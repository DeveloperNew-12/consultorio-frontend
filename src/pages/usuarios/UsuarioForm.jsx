// src/pages/usuarios/UsuarioForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchUserById, createUser, updateUser } from '../../api/usuarioService';
import StyledForm from '../../components/StyledForm';
import Button from '../../components/Button';
import useApi from '../../hooks/useApi';
import toast from 'react-hot-toast';

const UsuarioForm = () => {
  const [formData, setFormData] = useState({
    idusuario: '',
    nombre: '',
    correo: '',
    contrasena: '',
    estado: 'ACTIVO'
  });
  const [isEdit, setIsEdit] = useState(false);
  const { loading, apiCall } = useApi();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      cargarUsuario(id);
    }
  }, [id]);

  const cargarUsuario = async (id) => {
    try {
      const usuario = await apiCall(() => fetchUserById(id));
      setFormData({
        idusuario: usuario.idusuario,
        nombre: usuario.nombre,
        correo: usuario.correo || '',
        contrasena: '', // No cargar contraseña por seguridad
        estado: usuario.estado
      });
    } catch (error) {
      console.error('Error cargando usuario:', error);
      toast.error('Error cargando datos del usuario');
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
    
    if (!formData.idusuario || !formData.nombre) {
      toast.error('ID de usuario y nombre son requeridos');
      return;
    }

    if (!isEdit && !formData.contrasena) {
      toast.error('Contraseña es requerida para nuevos usuarios');
      return;
    }

    try {
      const dataToSend = { ...formData };
      if (isEdit && !dataToSend.contrasena) {
        delete dataToSend.contrasena; // No enviar contraseña vacía en edición
      }

      if (isEdit) {
        await apiCall(() => updateUser(formData.idusuario, dataToSend));
        toast.success('Usuario actualizado exitosamente');
      } else {
        await apiCall(() => createUser(dataToSend));
        toast.success('Usuario creado exitosamente');
      }
      
      navigate('/admin/usuarios');
    } catch (error) {
      console.error('Error guardando usuario:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <StyledForm
        title={isEdit ? 'Editar Usuario' : 'Crear Usuario'}
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ID de Usuario *
            </label>
            <input
              type="text"
              name="idusuario"
              value={formData.idusuario}
              onChange={handleChange}
              required
              disabled={isEdit}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
              placeholder="Ej: USR001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estado
            </label>
            <select
              name="estado"
              value={formData.estado}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="ACTIVO">Activo</option>
              <option value="INACTIVO">Inactivo</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre Completo *
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ej: Dr. Juan Pérez"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Correo Electrónico
          </label>
          <input
            type="email"
            name="correo"
            value={formData.correo}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="usuario@clinica.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contraseña {isEdit ? '(dejar vacío para mantener actual)' : '*'}
          </label>
          <input
            type="password"
            name="contrasena"
            value={formData.contrasena}
            onChange={handleChange}
            required={!isEdit}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="••••••••"
          />
        </div>

        <div className="flex justify-end space-x-4 pt-4">
          <Button
            type="button"
            variant="cancelar"
            onClick={() => navigate('/admin/usuarios')}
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

export default UsuarioForm;
