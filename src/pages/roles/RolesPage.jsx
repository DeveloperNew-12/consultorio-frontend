// src/pages/roles/RolesPage.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RolesList from './RolesList';
import RolForm from './RolForm';

const RolesPage = () => {
  return (
    <Routes>
      <Route path="/" element={<RolesList />} />
      <Route path="/crear" element={<RolForm />} />
      <Route path="/editar/:id" element={<RolForm />} />
    </Routes>
  );
};

export default RolesPage;
