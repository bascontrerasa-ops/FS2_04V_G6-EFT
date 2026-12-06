import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export function Navbar() {
  const { usuario, isAuthenticated, canAccessAdmin, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-pasteleria sticky-top">
        <div className="container">
          <Link className="navbar-brand brand-title fs-3 d-flex align-items-center gap-2" to="/">
            <i className="bi bi-cake2-fill text-danger"></i>
            Pasteleria Mil Sabores
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Abrir navegacion"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/productos">Productos</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/categorias">Categorias</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/ofertas">Ofertas</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/nosotros">Nosotros</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/blogs">Blogs</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/contacto">Contacto</NavLink></li>
            </ul>

            <div className="d-flex align-items-center gap-2 flex-wrap">
              <Link to="/carrito" className="btn btn-rosa btn-sm">
                <i className="bi bi-cart3 me-1"></i>
                Carrito ({totalItems})
              </Link>

              {isAuthenticated ? (
                <>
                  {canAccessAdmin && (
                    <Link to="/admin" className="btn btn-outline-dark btn-sm">
                      <i className="bi bi-speedometer2 me-1"></i>
                      Panel {usuario.rol}
                    </Link>
                  )}
                  <Link to="/perfil" className="btn btn-outline-secondary btn-sm">
                    <i className="bi bi-person-circle me-1"></i>
                    {usuario.nombre}
                  </Link>
                  <button onClick={handleLogout} className="btn btn-sm btn-danger">
                    Salir
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline-dark btn-sm">Iniciar sesion</Link>
                  <Link to="/registro" className="btn btn-chocolate btn-sm">Registrarse</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
