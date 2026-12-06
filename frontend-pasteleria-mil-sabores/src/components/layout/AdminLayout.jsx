import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function AdminLayout({ children }) {
  const { usuario, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <aside className="col-md-3 col-lg-2 admin-sidebar p-3 d-flex flex-column">
          <div className="mb-4">
            <h4 className="heading-script text-white mb-0">Mil Sabores</h4>
            <small className="text-warning">Panel {usuario?.rol}</small>
          </div>
          <nav className="nav flex-column flex-grow-1">
            {isAdmin && (
              <NavLink className="nav-link" end to="/admin">
                <i className="bi bi-speedometer2 me-2"></i>Dashboard
              </NavLink>
            )}
            <NavLink className="nav-link" to="/admin/ordenes">
              <i className="bi bi-receipt me-2"></i>Ordenes / Boletas
            </NavLink>
            <NavLink className="nav-link" to="/admin/productos">
              <i className="bi bi-box-seam me-2"></i>Productos
            </NavLink>
            {isAdmin && (
              <>
                <NavLink className="nav-link" to="/admin/categorias">
                  <i className="bi bi-tags me-2"></i>Categorias
                </NavLink>
                <NavLink className="nav-link" to="/admin/usuarios">
                  <i className="bi bi-people me-2"></i>Usuarios
                </NavLink>
                <NavLink className="nav-link" to="/admin/reportes">
                  <i className="bi bi-bar-chart-line me-2"></i>Reportes
                </NavLink>
                <NavLink className="nav-link" to="/admin/perfil">
                  <i className="bi bi-person-badge me-2"></i>Perfil
                </NavLink>
              </>
            )}
          </nav>
          <div className="mt-4 d-grid gap-2">
            <Link to="/" className="btn btn-rosa btn-sm">
              <i className="bi bi-shop me-1"></i>Ver Tienda
            </Link>
            <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
              <i className="bi bi-box-arrow-right me-1"></i>Cerrar Sesion
            </button>
          </div>
        </aside>
        <main className="col-md-9 col-lg-10 p-4">{children}</main>
      </div>
    </div>
  );
}
