import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';
import { calcularEdad, formatearCLP } from '../../utils/validators';

export function PerfilPage() {
  const { usuario, updateProfile } = useAuth();
  const [form, setForm] = useState({
    nombre: usuario?.nombre || '',
    apellidos: usuario?.apellidos || '',
    direccion: usuario?.direccion || '',
    codigoPromo: usuario?.codigoPromo || ''
  });
  const [guardado, setGuardado] = useState(false);
  const [ordenes, setOrdenes] = useState([]);

  useEffect(() => {
    apiService.getOrdenes().then((list) => {
      setOrdenes(list.filter((o) => o.clienteCorreo === usuario?.correo));
    });
  }, [usuario]);

  const edad = calcularEdad(usuario?.fechaNacimiento);

  const handleSave = async (e) => {
    e.preventDefault();
    await updateProfile(form);
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3000);
  };

  return (
    <main className="container py-4">
      <h1 className="mb-4">Mi Perfil y Pedidos</h1>
      <div className="row g-4">
        <div className="col-md-5">
          <form onSubmit={handleSave} className="card border-0 shadow-sm p-4">
            <h4>Datos Personales</h4>
            {guardado && <div className="alert alert-success py-2">Perfil actualizado correctamente.</div>}
            <div className="mb-2">
              <label className="form-label small fw-bold">RUN</label>
              <input className="form-control" value={usuario?.run || ''} disabled />
            </div>
            <div className="mb-2">
              <label className="form-label small fw-bold">Correo</label>
              <input className="form-control" value={usuario?.correo || ''} disabled />
            </div>
            <div className="mb-2">
              <label className="form-label small fw-bold">Nombre</label>
              <input className="form-control" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            </div>
            <div className="mb-2">
              <label className="form-label small fw-bold">Apellidos</label>
              <input className="form-control" value={form.apellidos} onChange={(e) => setForm({ ...form, apellidos: e.target.value })} />
            </div>
            <div className="mb-2">
              <label className="form-label small fw-bold">Direccion</label>
              <input className="form-control" value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} />
            </div>
            <div className="mb-3">
              <label className="form-label small fw-bold">Codigo Promocional</label>
              <input className="form-control" value={form.codigoPromo} onChange={(e) => setForm({ ...form, codigoPromo: e.target.value.toUpperCase() })} />
            </div>
            <button type="submit" className="btn btn-chocolate">Guardar cambios</button>
          </form>

          <div className="card border-0 shadow-sm p-3 mt-3">
            <h6>Tus Beneficios Activos</h6>
            <ul className="small mb-0">
              {edad !== null && edad >= 50 && <li className="text-success">50% de descuento por ser mayor de 50 anos</li>}
              {form.codigoPromo === 'FELICES50' && <li className="text-success">10% de descuento de por vida (FELICES50)</li>}
              {usuario?.correo?.endsWith('@duoc.cl') && <li className="text-success">Torta gratis en tu cumpleanos (Estudiante Duoc UC)</li>}
              {!(edad >= 50 || form.codigoPromo === 'FELICES50' || usuario?.correo?.endsWith('@duoc.cl')) && (
                <li>Agrega el codigo FELICES50 para activar un 10% de por vida.</li>
              )}
            </ul>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card border-0 shadow-sm p-4">
            <h4 className="mb-3">Seguimiento de mis Pedidos</h4>
            {ordenes.length === 0 ? (
              <p className="text-secondary-custom">Aun no has realizado compras.</p>
            ) : (
              ordenes.map((ord) => (
                <div key={ord.id} className="border rounded-3 p-3 mb-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>Orden #{ord.id}</strong>
                    <span className="badge badge-chocolate">{ord.estado}</span>
                  </div>
                  <small className="text-secondary-custom">Fecha: {ord.fecha} | Entrega: {ord.fechaEntrega}</small>
                  <div className="mt-2 fw-bold">Total: {formatearCLP(ord.total)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
