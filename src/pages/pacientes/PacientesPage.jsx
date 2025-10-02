// src/pages/pacientes/PacientesPage.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PacientesList from './PacientesList';
import PacienteForm from './PacienteForm';

const PacientesPage = () => {
  return (
    <Routes>
      <Route path="/" element={<PacientesList />} />
      <Route path="/crear" element={<PacienteForm />} />
      <Route path="/editar/:id" element={<PacienteForm />} />
    </Routes>
  );
};

export default PacientesPage;
