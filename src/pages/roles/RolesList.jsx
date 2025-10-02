// src/pages/roles/RolesList.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllRoles, deleteRol } from '../../api/rolService';
import CustomTable from '../../components/CustomTable';
import SearchBar from '../../components/SearchBar';
import Button from '../../components/Button';
import useApi from '../../hooks/useApi';
import toast from 'react-hot-toast';

const RolesList = () => {
  const [roles, setRoles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { loading, apiCall } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    cargarRoles();
  }, []);

  const cargarRoles = async () => {
    try {
      const data = await apiCall(() => fetchAllRoles());
      setRoles(data);
    } catch (error) {
      console.error('Error cargando roles:', error);
    }
  };

  const handleEdit = (rol) => {
    navigate(`/admin/roles/editar/${rol.idrol}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de que desea eliminar este rol?')) {
      try {
        await apiCall(() => deleteRol(id));
        toast.success('Rol eliminado exitosamente');
        cargarRoles();
      } catch (error) {
        console.error('Error eliminando rol:', error);
      }
    }
  };

  const filteredRoles = roles.filter(rol =>
    rol.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rol.idrol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (rol.descripcion && rol.descripcion.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const tableData = filteredRoles.map(rol => ({
    id: rol.idrol,
    'ID': rol.idrol,
    'Nombre': rol.nombre,
    'Descripción': rol.descripcion || 'Sin descripción'
  }));

  const columns = ['ID', 'Nombre', 'Descripción'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Roles</h1>
          <p className="text-gray-600">Administra los roles del sistema</p>
        </div>
        <Button
          variant="guardar"
          onClick={() => navigate('/admin/roles/crear')}
        >
          Nuevo Rol
        </Button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar roles..."
          />
        </div>

        <CustomTable
          title="Lista de Roles"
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

export default RolesList;
