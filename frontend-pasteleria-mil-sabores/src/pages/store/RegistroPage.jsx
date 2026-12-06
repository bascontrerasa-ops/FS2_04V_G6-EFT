import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { regiones, comunas } from '../../data/zonas';
import { validarRun, validarCorreo, validarPassword } from '../../utils/validators';
import { AlertBanner } from '../../components/common/AlertBanner';

export function RegistroPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    run: '',
    nombre: '',
    apellidos: '',
    correo: '',
    password: '',
    confirmarPassword: '',
    fechaNacimiento: '',
    region: regiones[0].nombre,
    comuna: 'Santiago',
    direccion: '',
    codigoPromo: ''
  });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');

  const regionObj = useMemo(() => regiones.find((r) => r.nombre === form.region) || regiones[0], [form.region]);
  const comunasFiltradas = useMemo(() => comunas.filter((c) => c.id_region === regionObj.id), [regionObj]);

  const handleRegionChange = (nuevaRegion) => {
    const r = regiones.find((reg) => reg.nombre === nuevaRegion);
    const primeraComuna = comunas.find((c) => c.id_region === r?.id)?.nombre || '';
    setForm({ ...form, region: nuevaRegion, comuna: primeraComuna });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral('');
    const errs = {};

    const resRun = validarRun(form.run);
    if (!resRun.valido) errs.run = resRun.mensaje;

    if (!form.nombre.trim()) errs.nombre = 'El nombre es requerido.';
    else if (form.nombre.length > 50) errs.nombre = 'Max 50 caracteres.';

    if (!form.apellidos.trim()) errs.apellidos = 'Los apellidos son requeridos.';
    else if (form.apellidos.length > 100) errs.apellidos = 'Max 100 caracteres.';

    const resCorreo = validarCorreo(form.correo);
    if (!resCorreo.valido) errs.correo = resCorreo.mensaje;

    const resPass = validarPassword(form.password);
    if (!resPass.valido) errs.password = resPass.mensaje;

    if (form.password !== form.confirmarPassword) {
      errs.confirmarPassword = 'Las contrasenas no coinciden.';
    }
    if (!form.direccion.trim()) errs.direccion = 'La direccion es requerida.';
    else if (form.direccion.length > 300) errs.direccion = 'Max 300 caracteres.';

    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      await register({
        run: form.run.trim().toUpperCase(),
        nombre: form.nombre.trim(),
        apellidos: form.apellidos.trim(),
        correo: form.correo.trim().toLowerCase(),
        password: form.password,
        fechaNacimiento: form.fechaNacimiento,
        region: form.region,
        comuna: form.comuna,
        direccion: form.direccion.trim(),
        codigoPromo: form.codigoPromo.trim().toUpperCase(),
        rol: 'Cliente'
      });
      navigate('/');
    } catch (err) {
      setErrorGeneral(err.message || 'No se pudo completar el registro.');
    }
  };

  return (
    <main className="container py-4" style={{ maxWidth: '720px' }}>
      <h1 className="text-center mb-3">Registro de Usuario</h1>
      <form onSubmit={handleSubmit} className="card border-0 shadow-sm p-4" noValidate>
        <AlertBanner message={errorGeneral} type="danger" />
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label fw-bold small">RUN (sin puntos ni guion) *</label>
            <input className={`form-control ${errores.run ? 'is-invalid' : ''}`} placeholder="19011022K" value={form.run} onChange={(e) => setForm({ ...form, run: e.target.value })} />
            {errores.run && <div className="invalid-feedback">{errores.run}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label fw-bold small">Nombre *</label>
            <input className={`form-control ${errores.nombre ? 'is-invalid' : ''}`} maxLength={50} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label fw-bold small">Apellidos *</label>
            <input className={`form-control ${errores.apellidos ? 'is-invalid' : ''}`} maxLength={100} value={form.apellidos} onChange={(e) => setForm({ ...form, apellidos: e.target.value })} />
            {errores.apellidos && <div className="invalid-feedback">{errores.apellidos}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Correo *</label>
            <input type="email" className={`form-control ${errores.correo ? 'is-invalid' : ''}`} maxLength={100} placeholder="@duoc.cl, @profesor.duoc.cl o @gmail.com" value={form.correo} onChange={(e) => setForm({ ...form, correo: e.target.value })} />
            {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Fecha de Nacimiento (opcional - activa beneficios)</label>
            <input type="date" className="form-control" value={form.fechaNacimiento} onChange={(e) => setForm({ ...form, fechaNacimiento: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Contrasena (4 a 10 caracteres) *</label>
            <input type="password" className={`form-control ${errores.password ? 'is-invalid' : ''}`} maxLength={10} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            {errores.password && <div className="invalid-feedback">{errores.password}</div>}
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold small">Confirmar contrasena *</label>
            <input type="password" className={`form-control ${errores.confirmarPassword ? 'is-invalid' : ''}`} maxLength={10} value={form.confirmarPassword} onChange={(e) => setForm({ ...form, confirmarPassword: e.target.value })} />
            {errores.confirmarPassword && <div className="invalid-feedback">{errores.confirmarPassword}</div>}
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
          <div className="col-md-8">
            <label className="form-label fw-bold small">Direccion *</label>
            <input className={`form-control ${errores.direccion ? 'is-invalid' : ''}`} maxLength={300} value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} />
            {errores.direccion && <div className="invalid-feedback">{errores.direccion}</div>}
          </div>
          <div className="col-md-4">
            <label className="form-label fw-bold small">Codigo promocional</label>
            <input className="form-control" placeholder="FELICES50" value={form.codigoPromo} onChange={(e) => setForm({ ...form, codigoPromo: e.target.value })} />
          </div>
        </div>
        <button type="submit" className="btn btn-chocolate w-100 mt-4">Registrar cuenta</button>
      </form>
    </main>
  );
}
