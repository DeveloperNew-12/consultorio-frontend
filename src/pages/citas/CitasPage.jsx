// src/pages/citas/CitasPage.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CitasList from './CitasList';
import CitaForm from './CitaForm';

const CitasPage = () => {
  return (
    <Routes>
      <Route path="/" element={<CitasList />} />
      <Route path="/crear" element={<CitaForm />} />
      <Route path="/editar/:id" element={<CitaForm />} />
    </Routes>
  );
};

export default CitasPage;
