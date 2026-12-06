import React, { useEffect, useState, useMemo } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { regiones, comunas } from '../../data/zonas';
import { validarRun, validarCorreo, validarPassword } from '../../utils/validators';

const USER_VACIO = {
  id: null, run: '', nombre: '', apellidos: '', correo: '', password: '',
  fechaNacimiento: '', rol: 'Cliente', region: regiones[0].nombre, comuna: 'Santiago', direccion: ''
};

export function AdminUsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [form, setForm] = useState(USER_VACIO);
  const [errores, setErrores] = useState({});

  const cargar = () => apiService.getUsuarios().then(setUsuarios);
  useEffect(() => { cargar(); }, []);

  const regionObj = useMemo(() => regiones.find((r) => r.nombre === form.region) || regiones[0], [form.region]);
  const comunasFiltradas = useMemo(() => comunas.filter((c) => c.id_region === regionObj.id), [regionObj]);

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = {};
    const resRun = validarRun(form.run);
    if (!resRun.valido) errs.run = resRun.mensaje;
    if (!form.nombre.trim() || form.nombre.length > 50) errs.nombre = 'Requerido (max 50).';
    if (!form.apellidos.trim() || form.apellidos.length > 100) errs.apellidos = 'Requerido (max 100).';
    const resCorreo = validarCorreo(form.correo);
    if (!resCorreo.valido) errs.correo = resCorreo.mensaje;
    if (!form.id) {
      const resPass = validarPassword(form.password);
      if (!resPass.valido) errs.password = resPass.mensaje;
    }
    if (!form.direccion.trim() || form.direccion.length > 300) errs.direccion = 'Requerido (max 300).';
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    await apiService.saveUsuario({ ...form, run: form.run.toUpperCase() });
    setMostrarForm(false);
    setForm(USER_VACIO);
    cargar();
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Gestion de Usuarios</h1>
        <button className="btn btn-chocolate btn-sm" onClick={() => { setForm(USER_VACIO); setMostrarForm(!mostrarForm); }}>
          + Nuevo Usuario
        </button>
      </div>

      {mostrarForm && (
        <form onSubmit={handleSave} className="card border-0 shadow-sm p-4 mb-4" noValidate>
          <h4>{form.id ? 'Editar Usuario' : 'Crear Usuario'}</h4>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label small fw-bold">RUN *</label>
              <input className={`form-control ${errores.run ? 'is-invalid' : ''}`} value={form.run} onChange={(e) => setForm({ ...form, run: e.target.value })} />
              {errores.run && <div className="invalid-feedback">{errores.run}</div>}
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">Nombre *</label>
              <input className={`form-control ${errores.nombre ? 'is-invalid' : ''}`} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">Apellidos *</label>
              <input className={`form-control ${errores.apellidos ? 'is-invalid' : ''}`} value={form.apellidos} onChange={(e) => setForm({ ...form, apellidos: e.target.value })} />
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">Tipo de Usuario *</label>
              <select className="form-select" value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })}>
                <option value="Administrador">Administrador</option>
                <option value="Vendedor">Vendedor</option>
                <option value="Cliente">Cliente</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-bold">Correo *</label>
              <input type="email" className={`form-control ${errores.correo ? 'is-invalid' : ''}`} value={form.correo} onChange={(e) => setForm({ ...form, correo: e.target.value })} />
              {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-bold">Contrasena {form.id ? '(opcional)' : '*'}</label>
              <input type="password" className={`form-control ${errores.password ? 'is-invalid' : ''}`} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-bold">Fecha Nacimiento</label>
              <input type="date" className="form-control" value={form.fechaNacimiento || ''} onChange={(e) => setForm({ ...form, fechaNacimiento: e.target.value })} />
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-bold">Region</label>
              <select className="form-select" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })}>
                {regiones.map((r) => <option key={r.id} value={r.nombre}>{r.nombre}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-bold">Comuna</label>
              <select className="form-select" value={form.comuna} onChange={(e) => setForm({ ...form, comuna: e.target.value })}>
                {comunasFiltradas.map((c) => <option key={c.id} value={c.nombre}>{c.nombre}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-bold">Direccion *</label>
              <input className={`form-control ${errores.direccion ? 'is-invalid' : ''}`} value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} />
            </div>
          </div>
          <div className="mt-3 d-flex gap-2">
            <button type="submit" className="btn btn-chocolate">Guardar</button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => setMostrarForm(false)}>Cancelar</button>
          </div>
        </form>
      )}

      <div className="card border-0 shadow-sm p-3">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr><th>RUN</th><th>Nombre</th><th>Correo</th><th>Rol</th><th>Comuna</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td><code>{u.run}</code></td>
                  <td>{u.nombre} {u.apellidos}</td>
                  <td>{u.correo}</td>
                  <td><span className="badge badge-chocolate">{u.rol}</span></td>
                  <td>{u.comuna}</td>
                  <td>
                    <button className="btn btn-outline-primary btn-sm me-1" onClick={() => { setForm(u); setMostrarForm(true); }}>Editar</button>
                    <button className="btn btn-outline-danger btn-sm" onClick={async () => { await apiService.deleteUsuario(u.id); cargar(); }}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
