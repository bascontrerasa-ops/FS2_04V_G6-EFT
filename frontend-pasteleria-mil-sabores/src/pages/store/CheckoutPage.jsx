import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { regiones, comunas } from '../../data/zonas';
import { apiService } from '../../services/api';
import { calcularBeneficiosCompra, formatearCLP, validarCorreo } from '../../utils/validators';

export function CheckoutPage() {
  const { items, clearCart } = useCart();
  const { usuario } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const cuponAplicado = location.state?.cuponAplicado || usuario?.codigoPromo || '';
  const resumen = calcularBeneficiosCompra(usuario, items, cuponAplicado);

  const [form, setForm] = useState({
    nombre: usuario?.nombre || '',
    apellidos: usuario?.apellidos || '',
    correo: usuario?.correo || '',
    calle: usuario?.direccion || '',
    departamento: '',
    region: usuario?.region || regiones[0].nombre,
    comuna: usuario?.comuna || 'Santiago',
    fechaEntrega: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
    indicaciones: ''
  });
  const [errores, setErrores] = useState({});
  const [simularError, setSimularError] = useState(false);

  const regionObj = useMemo(() => regiones.find((r) => r.nombre === form.region) || regiones[0], [form.region]);
  const comunasFiltradas = useMemo(() => comunas.filter((c) => c.id_region === regionObj.id), [regionObj]);

  const handleRegionChange = (nuevaRegion) => {
    const r = regiones.find((reg) => reg.nombre === nuevaRegion);
    const primeraComuna = comunas.find((c) => c.id_region === r?.id)?.nombre || '';
    setForm({ ...form, region: nuevaRegion, comuna: primeraComuna });
  };

  const handlePagar = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.nombre.trim()) errs.nombre = 'El nombre es requerido.';
    if (!form.apellidos.trim()) errs.apellidos = 'Los apellidos son requeridos.';
    const resCorreo = validarCorreo(form.correo);
    if (!resCorreo.valido) errs.correo = resCorreo.mensaje;
    if (!form.calle.trim()) errs.calle = 'La calle es requerida.';
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    const payloadOrden = {
      clienteNombre: `${form.nombre} ${form.apellidos}`.trim(),
      clienteCorreo: form.correo,
      direccion: `${form.calle}${form.departamento ? ', ' + form.departamento : ''}, ${form.comuna}, ${form.region}`,
      region: form.region,
      comuna: form.comuna,
      fechaEntrega: form.fechaEntrega,
      indicaciones: form.indicaciones,
      subtotal: resumen.subtotal,
      descuento: resumen.descuento,
      total: resumen.total,
      items
    };

    if (simularError) {
      navigate('/compra-error', { state: { orden: payloadOrden } });
      return;
    }

    const ordenCreada = await apiService.createOrden(payloadOrden);
    clearCart();
    navigate('/compra-exitosa', { state: { orden: ordenCreada } });
  };

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Checkout - Paso de Pago</h1>
        <span className="badge badge-chocolate fs-5">Total a pagar: {formatearCLP(resumen.total)}</span>
      </div>

      <form onSubmit={handlePagar} className="card border-0 shadow-sm p-4">
        <h4 className="mb-3">Informacion del cliente</h4>
        {usuario && (
          <div className="alert alert-info py-2 small">
            Tus datos de sesion fueron cargados automaticamente.
          </div>
        )}
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <label className="form-label fw-bold small">Nombre *</label>
            <input className="form-control" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            {errores.nombre && <div className="text-danger small">{errores.nombre}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Apellidos *</label>
            <input className="form-control" value={form.apellidos} onChange={(e) => setForm({ ...form, apellidos: e.target.value })} />
            {errores.apellidos && <div className="text-danger small">{errores.apellidos}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Correo *</label>
            <input type="email" className="form-control" value={form.correo} onChange={(e) => setForm({ ...form, correo: e.target.value })} />
            {errores.correo && <div className="text-danger small">{errores.correo}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Fecha de entrega preferida *</label>
            <input type="date" className="form-control" value={form.fechaEntrega} onChange={(e) => setForm({ ...form, fechaEntrega: e.target.value })} required />
          </div>
        </div>

        <h4 className="mb-3">Direccion de entrega</h4>
        <div className="row g-3 mb-4">
          <div className="col-md-8">
            <label className="form-label fw-bold small">Calle y numero *</label>
            <input className="form-control" value={form.calle} onChange={(e) => setForm({ ...form, calle: e.target.value })} />
            {errores.calle && <div className="text-danger small">{errores.calle}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label fw-bold small">Departamento (opcional)</label>
            <input className="form-control" placeholder="Ej: Depto 603" value={form.departamento} onChange={(e) => setForm({ ...form, departamento: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Region *</label>
            <select className="form-select" value={form.region} onChange={(e) => handleRegionChange(e.target.value)}>
              {regiones.map((r) => <option key={r.id} value={r.nombre}>{r.nombre}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Comuna *</label>
            <select className="form-select" value={form.comuna} onChange={(e) => setForm({ ...form, comuna: e.target.value })}>
              {comunasFiltradas.map((c) => <option key={c.id} value={c.nombre}>{c.nombre}</option>)}
            </select>
          </div>
          <div className="col-12">
            <label className="form-label fw-bold small">Indicaciones para la entrega (opcional)</label>
            <textarea className="form-control" rows={2} value={form.indicaciones} onChange={(e) => setForm({ ...form, indicaciones: e.target.value })} />
          </div>
        </div>

        <div className="form-check mb-3">
          <input id="chkSimularError" type="checkbox" className="form-check-input" checked={simularError} onChange={(e) => setSimularError(e.target.checked)} />
          <label htmlFor="chkSimularError" className="form-check-label small text-secondary-custom">
            Simular rechazo de pago (para demostracion de vista de error)
          </label>
        </div>

        <div className="text-end">
          <button type="submit" className="btn btn-success btn-lg">
            Pagar ahora {formatearCLP(resumen.total)}
          </button>
        </div>
      </form>
    </main>
  );
}
