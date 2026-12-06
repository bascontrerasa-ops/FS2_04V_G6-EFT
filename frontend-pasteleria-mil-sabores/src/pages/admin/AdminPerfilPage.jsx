import React from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { useAuth } from '../../context/AuthContext';

export function AdminPerfilPage() {
  const { usuario } = useAuth();
  return (
    <AdminLayout>
      <h1 className="mb-3">Perfil Administrativo</h1>
      <div className="card border-0 shadow-sm p-4" style={{ maxWidth: '520px' }}>
        <p><strong>Nombre:</strong> {usuario?.nombre} {usuario?.apellidos}</p>
        <p><strong>RUN:</strong> {usuario?.run}</p>
        <p><strong>Correo:</strong> {usuario?.correo}</p>
        <p><strong>Rol:</strong> <span className="badge badge-chocolate">{usuario?.rol}</span></p>
        <p className="mb-0"><strong>Direccion:</strong> {usuario?.direccion}, {usuario?.comuna}</p>
      </div>
    </AdminLayout>
  );
}
