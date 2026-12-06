import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { validarCorreo, validarPassword } from '../../utils/validators';
import { AlertBanner } from '../../components/common/AlertBanner';

export function LoginPage() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral('');
    const resCorreo = validarCorreo(correo);
    const resPass = validarPassword(password);
    const nextErr = {};
    if (!resCorreo.valido) nextErr.correo = resCorreo.mensaje;
    if (!resPass.valido) nextErr.password = resPass.mensaje;
    setErrores(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    try {
      const user = await login(correo, password);
      if (user.rol === 'Administrador') navigate('/admin');
      else if (user.rol === 'Vendedor') navigate('/admin/ordenes');
      else navigate('/');
    } catch (err) {
      setErrorGeneral(err.message || 'Credenciales invalidas.');
    }
  };

  return (
    <main className="container py-5" style={{ maxWidth: '480px' }}>
      <div className="text-center mb-4">
        <i className="bi bi-cake2-fill fs-1 text-danger"></i>
        <h1>Pasteleria Mil Sabores</h1>
        <p className="text-secondary-custom">Inicia sesion para acceder a tus descuentos y pedidos</p>
      </div>
      <form onSubmit={handleSubmit} className="card border-0 shadow-sm p-4" noValidate>
        <AlertBanner message={errorGeneral} type="danger" />
        <div className="mb-3">
          <label htmlFor="loginCorreo" className="form-label fw-bold">Correo *</label>
          <input
            id="loginCorreo"
            type="email"
            maxLength={100}
            className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="ejemplo@duoc.cl"
            autoComplete="email"
          />
          {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="loginPass" className="form-label fw-bold">Contrasena *</label>
          <input
            id="loginPass"
            type="password"
            maxLength={10}
            className={`form-control ${errores.password ? 'is-invalid' : ''}`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Entre 4 y 10 caracteres"
            autoComplete="current-password"
          />
          {errores.password && <div className="invalid-feedback">{errores.password}</div>}
        </div>
        <button type="submit" className="btn btn-chocolate w-100 mb-3">Iniciar sesion</button>
        <p className="small text-center mb-2">
          No tienes cuenta? <Link to="/registro">Registrate aqui</Link>
        </p>
        <div className="border-top pt-2 small text-secondary-custom">
          <strong>Cuentas de prueba:</strong><br />
          Admin: admin@duoc.cl / admin123<br />
          Vendedor: vendedor@profesor.duoc.cl / venta123<br />
          Cliente (+50 anos): cliente@gmail.com / cli123
        </div>
      </form>
    </main>
  );
}
