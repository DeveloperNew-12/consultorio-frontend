// src/pages/usuarios/UsuariosList.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllUsers, deleteUser, changeUserStatus } from '../../api/usuarioService';
import CustomTable from '../../components/CustomTable';
import SearchBar from '../../components/SearchBar';
import Button from '../../components/Button';
import useApi from '../../hooks/useApi';
import toast from 'react-hot-toast';

const UsuariosList = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { loading, apiCall } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const data = await apiCall(() => fetchAllUsers());
      setUsuarios(data);
    } catch (error) {
      console.error('Error cargando usuarios:', error);
    }
  };

  const handleEdit = (usuario) => {
    navigate(`/admin/usuarios/editar/${usuario.idusuario}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de que desea eliminar este usuario?')) {
      try {
        await apiCall(() => deleteUser(id));
        toast.success('Usuario eliminado exitosamente');
        cargarUsuarios();
      } catch (error) {
        console.error('Error eliminando usuario:', error);
      }
    }
  };

  const handleEstadoChange = async (usuario, nuevoEstado) => {
    try {
      await apiCall(() => changeUserStatus(usuario.idusuario, nuevoEstado));
      toast.success(`Usuario ${nuevoEstado === 'ACTIVO' ? 'activado' : 'desactivado'} exitosamente`);
      cargarUsuarios();
    } catch (error) {
      console.error('Error cambiando estado:', error);
    }
  };

  const filteredUsuarios = usuarios.filter(usuario =>
    usuario.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    usuario.correo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    usuario.idusuario.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tableData = filteredUsuarios.map(usuario => ({
    id: usuario.idusuario,
    'ID': usuario.idusuario,
    'Nombre': usuario.nombre,
    'Correo': usuario.correo || 'N/A',
    'Estado': usuario.estado,
    'Último Login': usuario.ultimologin ? new Date(usuario.ultimologin).toLocaleDateString() : 'N/A'
  }));

  const columns = ['ID', 'Nombre', 'Correo', 'Estado', 'Último Login'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Usuarios</h1>
          <p className="text-gray-600">Administra los usuarios del sistema</p>
        </div>
        <Button
          variant="guardar"
          onClick={() => navigate('/admin/usuarios/crear')}
        >
          Nuevo Usuario
        </Button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar usuarios..."
          />
        </div>

        <CustomTable
          title="Lista de Usuarios"
          columns={columns}
          data={tableData}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {loading && (
          <div className="flex justify-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsuariosList;
