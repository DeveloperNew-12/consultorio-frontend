// src/pages/citas/CitaForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchCitaById, createCita, updateCita } from '../../api/citaService';
import { fetchAllPacientes } from '../../api/pacienteService';
import { fetchAllUsers } from '../../api/usuarioService';
import StyledForm from '../../components/StyledForm';
import Button from '../../components/Button';
import useApi from '../../hooks/useApi';
import toast from 'react-hot-toast';

const CitaForm = () => {
  const [formData, setFormData] = useState({
    idcita: '',
    fecha: '',
    horarioini: '',
    horafin: '',
    estado: 'Agendada',
    motivo: '',
    canalrecordatorio: 'WhatsApp',
    paciente: '',
    odontologo: ''
  });
  const [pacientes, setPacientes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const { loading, apiCall } = useApi();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    cargarDatosIniciales();
    if (id) {
      setIsEdit(true);
      cargarCita(id);
    }
  }, [id]);

  const cargarDatosIniciales = async () => {
    try {
      const [pacientesData, usuariosData] = await Promise.all([
        apiCall(() => fetchAllPacientes()),
        apiCall(() => fetchAllUsers())
      ]);
      setPacientes(pacientesData);
      setUsuarios(usuariosData);
    } catch (error) {
      console.error('Error cargando datos iniciales:', error);
    }
  };

  const cargarCita = async (id) => {
    try {
      const cita = await apiCall(() => fetchCitaById(id));
      setFormData({
        idcita: cita.idcita,
        fecha: cita.fecha,
        horarioini: cita.horarioini,
        horafin: cita.horafin,
        estado: cita.estado,
        motivo: cita.motivo,
        canalrecordatorio: cita.canalrecordatorio || 'WhatsApp',
        paciente: cita.paciente,
        odontologo: cita.odontologo
      });
    } catch (error) {
      console.error('Error cargando cita:', error);
      toast.error('Error cargando datos de la cita');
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
    
    if (!formData.idcita || !formData.fecha || !formData.horarioini || !formData.horafin || !formData.paciente || !formData.odontologo) {
      toast.error('Los campos marcados con * son requeridos');
      return;
    }

    // Validar que la hora de fin sea mayor que la hora de inicio
    if (formData.horarioini >= formData.horafin) {
      toast.error('La hora de fin debe ser mayor que la hora de inicio');
      return;
    }

    try {
      if (isEdit) {
        await apiCall(() => updateCita(formData.idcita, formData));
        toast.success('Cita actualizada exitosamente');
      } else {
        await apiCall(() => createCita(formData));
        toast.success('Cita creada exitosamente');
      }
      
      navigate('/admin/citas');
    } catch (error) {
      console.error('Error guardando cita:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <StyledForm
        title={isEdit ? 'Editar Cita' : 'Crear Cita'}
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ID de Cita *
            </label>
            <input
              type="text"
              name="idcita"
              value={formData.idcita}
              onChange={handleChange}
              required
              disabled={isEdit}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
              placeholder="Ej: CIT001"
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
              <option value="Agendada">Agendada</option>
              <option value="Confirmada">Confirmada</option>
              <option value="Completada">Completada</option>
              <option value="Cancelada">Cancelada</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Fecha *
          </label>
          <input
            type="date"
            name="fecha"
            value={formData.fecha}
            onChange={handleChange}
            required
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hora de Inicio *
            </label>
            <input
              type="time"
              name="horarioini"
              value={formData.horarioini}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hora de Fin *
            </label>
            <input
              type="time"
              name="horafin"
              value={formData.horafin}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Paciente *
            </label>
            <select
              name="paciente"
              value={formData.paciente}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccionar paciente</option>
              {pacientes.map(paciente => (
                <option key={paciente.idpaciente} value={paciente.idpaciente}>
                  {paciente.nombres} - {paciente.ci}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Odontólogo *
            </label>
            <select
              name="odontologo"
              value={formData.odontologo}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccionar odontólogo</option>
              {usuarios.map(usuario => (
                <option key={usuario.idusuario} value={usuario.idusuario}>
                  {usuario.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Motivo de la Cita *
          </label>
          <textarea
            name="motivo"
            value={formData.motivo}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe el motivo de la cita..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Canal de Recordatorio
          </label>
          <select
            name="canalrecordatorio"
            value={formData.canalrecordatorio}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="WhatsApp">WhatsApp</option>
            <option value="SMS">SMS</option>
            <option value="Email">Email</option>
          </select>
        </div>

        <div className="flex justify-end space-x-4 pt-4">
          <Button
            type="button"
            variant="cancelar"
            onClick={() => navigate('/admin/citas')}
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

export default CitaForm;
