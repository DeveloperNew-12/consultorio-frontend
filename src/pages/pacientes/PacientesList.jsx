// src/pages/pacientes/PacientesList.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllPacientes, deletePaciente, searchPacienteByCI } from '../../api/pacienteService';
import CustomTable from '../../components/CustomTable';
import SearchBar from '../../components/SearchBar';
import Button from '../../components/Button';
import useApi from '../../hooks/useApi';
import toast from 'react-hot-toast';

const PacientesList = () => {
  const [pacientes, setPacientes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { loading, apiCall } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    cargarPacientes();
  }, []);

  const cargarPacientes = async () => {
    try {
      const data = await apiCall(() => fetchAllPacientes());
      setPacientes(data);
    } catch (error) {
      console.error('Error cargando pacientes:', error);
    }
  };

  const handleEdit = (paciente) => {
    navigate(`/admin/pacientes/editar/${paciente.idpaciente}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de que desea eliminar este paciente?')) {
      try {
        await apiCall(() => deletePaciente(id));
        toast.success('Paciente eliminado exitosamente');
        cargarPacientes();
      } catch (error) {
        console.error('Error eliminando paciente:', error);
      }
    }
  };

  const handleBuscarPorCI = async () => {
    if (searchTerm.trim()) {
      try {
        const data = await apiCall(() => searchPacienteByCI(searchTerm));
        setPacientes(data);
      } catch (error) {
        console.error('Error buscando por CI:', error);
      }
    } else {
      cargarPacientes();
    }
  };

  const filteredPacientes = pacientes.filter(paciente =>
    paciente.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paciente.ci.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paciente.idpaciente.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (paciente.correo && paciente.correo.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const tableData = filteredPacientes.map(paciente => ({
    id: paciente.idpaciente,
    'ID': paciente.idpaciente,
    'Nombres': paciente.nombres,
    'CI': paciente.ci,
    'Teléfono': paciente.telefono,
    'Correo': paciente.correo || 'N/A',
    'Sexo': paciente.sexo === 'M' ? 'Masculino' : 'Femenino'
  }));

  const columns = ['ID', 'Nombres', 'CI', 'Teléfono', 'Correo', 'Sexo'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Pacientes</h1>
          <p className="text-gray-600">Administra los pacientes del consultorio</p>
        </div>
        <Button
          variant="guardar"
          onClick={() => navigate('/admin/pacientes/crear')}
        >
          Nuevo Paciente
        </Button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4 flex gap-4">
          <div className="flex-1">
            <SearchBar
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar pacientes por nombre, CI o correo..."
            />
          </div>
          <Button
            variant="editar"
            onClick={handleBuscarPorCI}
            disabled={!searchTerm.trim()}
          >
            Buscar por CI
          </Button>
          <Button
            variant="cancelar"
            onClick={() => {
              setSearchTerm('');
              cargarPacientes();
            }}
          >
            Limpiar
          </Button>
        </div>

        <CustomTable
          title="Lista de Pacientes"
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

export default PacientesList;
