// src/pages/usuarios/UsuariosPage.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import UsuariosList from './UsuariosList';
import UsuarioForm from './UsuarioForm';

const UsuariosPage = () => {
  return (
    <Routes>
      <Route path="/" element={<UsuariosList />} />
      <Route path="/crear" element={<UsuarioForm />} />
      <Route path="/editar/:id" element={<UsuarioForm />} />
    </Routes>
  );
};

export default UsuariosPage;
