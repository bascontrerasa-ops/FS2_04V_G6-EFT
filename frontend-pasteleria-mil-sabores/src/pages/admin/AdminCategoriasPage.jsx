import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';

export function AdminCategoriasPage() {
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({ id: null, nombre: '', descripcion: '' });

  const cargar = () => apiService.getCategorias().then(setCategorias);
  useEffect(() => { cargar(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) return;
    await apiService.saveCategoria(form);
    setForm({ id: null, nombre: '', descripcion: '' });
    cargar();
  };

  return (
    <AdminLayout>
      <h1 className="mb-3">Gestion de Categorias</h1>
      <form onSubmit={handleSubmit} className="card border-0 shadow-sm p-3 mb-4">
        <div className="row g-2 align-items-end">
          <div className="col-md-4">
            <label className="form-label small fw-bold">Nombre Categoria *</label>
            <input className="form-control" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-bold">Descripcion</label>
            <input className="form-control" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
          </div>
          <div className="col-md-2 d-grid">
            <button type="submit" className="btn btn-chocolate">{form.id ? 'Actualizar' : 'Crear'}</button>
          </div>
        </div>
      </form>

      <div className="card border-0 shadow-sm p-3">
        <table className="table align-middle mb-0">
          <thead>
            <tr><th>ID</th><th>Nombre</th><th>Descripcion</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {categorias.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td className="fw-bold">{c.nombre}</td>
                <td>{c.descripcion}</td>
                <td>
                  <button className="btn btn-outline-primary btn-sm me-1" onClick={() => setForm(c)}>Editar</button>
                  <button className="btn btn-outline-danger btn-sm" onClick={async () => { await apiService.deleteCategoria(c.id); cargar(); }}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
