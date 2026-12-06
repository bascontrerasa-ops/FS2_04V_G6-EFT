import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';

export function AdminDashboardPage() {
  const [stats, setStats] = useState({ ordenes: 0, productos: 0, usuarios: 0, criticos: 0 });

  useEffect(() => {
    Promise.all([
      apiService.getOrdenes(),
      apiService.getProductos(),
      apiService.getUsuarios()
    ]).then(([ordenes, productos, usuarios]) => {
      const criticos = productos.filter((p) => p.stockCritico !== undefined && p.stock <= p.stockCritico).length;
      setStats({ ordenes: ordenes.length, productos: productos.length, usuarios: usuarios.length, criticos });
    });
  }, []);

  return (
    <AdminLayout>
      <h1 className="mb-1">Dashboard Administrativo</h1>
      <p className="text-secondary-custom mb-4">Resumen de las actividades diarias de Pasteleria Mil Sabores</p>

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card kpi-card bg-primary text-white p-3">
            <small>Compras / Boletas</small>
            <h2 className="text-white mb-0">{stats.ordenes}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card kpi-card bg-success text-white p-3">
            <small>Productos en Catalogo</small>
            <h2 className="text-white mb-0">{stats.productos}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card kpi-card bg-warning text-dark p-3">
            <small>Usuarios Registrados</small>
            <h2 className="text-dark mb-0">{stats.usuarios}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card kpi-card bg-danger text-white p-3">
            <small>Productos en Stock Critico</small>
            <h2 className="text-white mb-0">{stats.criticos}</h2>
          </div>
        </div>
      </div>

      <div className="row g-3">
        {[
          { to: '/admin/ordenes', icon: 'bi-receipt', title: 'Ordenes y Boletas', desc: 'Gestion y seguimiento de pedidos realizados.' },
          { to: '/admin/productos', icon: 'bi-box-seam', title: 'Productos', desc: 'Administrar inventario, precios y stock critico.' },
          { to: '/admin/categorias', icon: 'bi-tags', title: 'Categorias', desc: 'Organizar productos por linea de reposteria.' },
          { to: '/admin/usuarios', icon: 'bi-people', title: 'Usuarios', desc: 'Gestion de cuentas, roles y permisos.' },
          { to: '/admin/reportes', icon: 'bi-bar-chart-line', title: 'Reportes', desc: 'Informes de ventas e inventario critico.' },
          { to: '/admin/perfil', icon: 'bi-person-badge', title: 'Perfil', desc: 'Configuracion de la cuenta administrativa.' }
        ].map((item) => (
          <div className="col-md-4" key={item.to}>
            <Link to={item.to} className="text-decoration-none">
              <div className="card card-producto p-4 text-center h-100">
                <i className={`bi ${item.icon} fs-2 text-danger mb-2`}></i>
                <h5>{item.title}</h5>
                <p className="small text-secondary-custom mb-0">{item.desc}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
