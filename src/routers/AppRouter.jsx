// src/routers/AppRouter.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import Dashboard from '../pages/Dashboard';
import UsuariosPage from '../pages/usuarios/UsuariosPage';
import RolesPage from '../pages/roles/RolesPage';
import PacientesPage from '../pages/pacientes/PacientesPage';
import CitasPage from '../pages/citas/CitasPage';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/admin" element={<Layout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="usuarios/*" element={<UsuariosPage />} />
        <Route path="roles/*" element={<RolesPage />} />
        <Route path="pacientes/*" element={<PacientesPage />} />
        <Route path="citas/*" element={<CitasPage />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
