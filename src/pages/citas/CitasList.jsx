// src/pages/citas/CitasList.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllCitas, deleteCita, confirmarCita, cancelarCita, completarCita } from '../../api/citaService';
import { fetchAllPacientes } from '../../api/pacienteService';
import { fetchAllUsers } from '../../api/usuarioService';
import CustomTable from '../../components/CustomTable';
import SearchBar from '../../components/SearchBar';
import Button from '../../components/Button';
import useApi from '../../hooks/useApi';
import toast from 'react-hot-toast';

const CitasList = () => {
  const [citas, setCitas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const { loading, apiCall } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [citasData, pacientesData, usuariosData] = await Promise.all([
        apiCall(() => fetchAllCitas()),
        apiCall(() => fetchAllPacientes()),
        apiCall(() => fetchAllUsers())
      ]);
      setCitas(citasData);
      setPacientes(pacientesData);
      setUsuarios(usuariosData);
    } catch (error) {
      console.error('Error cargando datos:', error);
    }
  };

  const handleEdit = (cita) => {
    navigate(`/admin/citas/editar/${cita.idcita}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta cita?')) {
      try {
        await apiCall(() => deleteCita(id));
        toast.success('Cita eliminada exitosamente');
        cargarDatos();
      } catch (error) {
        console.error('Error eliminando cita:', error);
      }
    }
  };

  const handleEstadoChange = async (cita, accion) => {
    try {
      switch (accion) {
        case 'confirmar':
          await apiCall(() => confirmarCita(cita.idcita));
          toast.success('Cita confirmada exitosamente');
          break;
        case 'cancelar':
          const motivo = prompt('Motivo de cancelación:');
          if (motivo) {
            await apiCall(() => cancelarCita(cita.idcita, motivo));
            toast.success('Cita cancelada exitosamente');
          }
          break;
        case 'completar':
          await apiCall(() => completarCita(cita.idcita));
          toast.success('Cita marcada como completada');
          break;
      }
      cargarDatos();
    } catch (error) {
      console.error('Error cambiando estado:', error);
    }
  };

  const getPacienteNombre = (pacienteId) => {
    const paciente = pacientes.find(p => p.idpaciente === pacienteId);
    return paciente ? paciente.nombres : 'N/A';
  };

  const getOdontologoNombre = (odontologoId) => {
    const odontologo = usuarios.find(u => u.idusuario === odontologoId);
    return odontologo ? odontologo.nombre : 'N/A';
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'Agendada':
        return 'bg-yellow-100 text-yellow-800';
      case 'Confirmada':
        return 'bg-blue-100 text-blue-800';
      case 'Completada':
        return 'bg-green-100 text-green-800';
      case 'Cancelada':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredCitas = citas.filter(cita => {
    const matchesSearch = 
      cita.idcita.toLowerCase().includes(searchTerm.toLowerCase()) ||
      getPacienteNombre(cita.paciente).toLowerCase().includes(searchTerm.toLowerCase()) ||
      getOdontologoNombre(cita.odontologo).toLowerCase().includes(searchTerm.toLowerCase()) ||
      cita.motivo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesEstado = !filtroEstado || cita.estado === filtroEstado;
    
    return matchesSearch && matchesEstado;
  });

  const tableData = filteredCitas.map(cita => ({
    id: cita.idcita,
    'ID': cita.idcita,
    'Fecha': new Date(cita.fecha).toLocaleDateString(),
    'Hora': `${cita.horarioini} - ${cita.horafin}`,
    'Paciente': getPacienteNombre(cita.paciente),
    'Odontólogo': getOdontologoNombre(cita.odontologo),
    'Motivo': cita.motivo,
    'Estado': cita.estado
  }));

  const columns = ['ID', 'Fecha', 'Hora', 'Paciente', 'Odontólogo', 'Motivo', 'Estado'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Citas</h1>
          <p className="text-gray-600">Administra las citas del consultorio</p>
        </div>
        <Button
          variant="guardar"
          onClick={() => navigate('/admin/citas/crear')}
        >
          Nueva Cita
        </Button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4 flex gap-4">
          <div className="flex-1">
            <SearchBar
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar citas por ID, paciente, odontólogo o motivo..."
            />
          </div>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos los estados</option>
            <option value="Agendada">Agendada</option>
            <option value="Confirmada">Confirmada</option>
            <option value="Completada">Completada</option>
            <option value="Cancelada">Cancelada</option>
          </select>
        </div>

        <CustomTable
          title="Lista de Citas"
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

export default CitasList;
