import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { validarProducto, formatearCLP } from '../../utils/validators';

const FORM_VACIO = {
  codigo: '',
  nombre: '',
  descripcion: '',
  precio: '',
  stock: '',
  stockCritico: 5,
  categoria: 'Tortas Cuadradas',
  tipoTorta: 'Cuadrada',
  enOferta: false,
  imagen: ''
};

export function AdminProductosPage() {
  const { isAdmin } = useAuth();
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [soloCriticos, setSoloCriticos] = useState(false);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState(FORM_VACIO);
  const [errores, setErrores] = useState({});

  const cargar = () => {
    apiService.getProductos().then(setProductos);
    apiService.getCategorias().then(setCategorias);
  };

  useEffect(() => { cargar(); }, []);

  const visibles = soloCriticos
    ? productos.filter((p) => p.stockCritico !== undefined && p.stock <= p.stockCritico)
    : productos;

  const handleGuardar = async (e) => {
    e.preventDefault();
    const { valido, errores: err } = validarProducto(form);
    setErrores(err);
    if (!valido) return;
    await apiService.saveProducto({
      ...form,
      precio: Number(form.precio),
      stock: Number(form.stock),
      stockCritico: form.stockCritico === '' ? 0 : Number(form.stockCritico),
      imagen: form.imagen || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80'
    }, editando);
    setMostrarForm(false);
    setForm(FORM_VACIO);
    setEditando(false);
    cargar();
  };

  const handleEditar = (prod) => {
    setForm(prod);
    setEditando(true);
    setMostrarForm(true);
    setErrores({});
  };

  const handleEliminar = async (codigo) => {
    await apiService.deleteProducto(codigo);
    cargar();
  };

  return (
    <AdminLayout>
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h1>Gestion de Productos</h1>
        <div className="d-flex gap-2">
          <button
            className={`btn btn-sm ${soloCriticos ? 'btn-danger' : 'btn-outline-danger'}`}
            onClick={() => setSoloCriticos(!soloCriticos)}
          >
            {soloCriticos ? 'Mostrar todos' : 'Listado Stock Critico'}
          </button>
          {isAdmin && (
            <button
              className="btn btn-chocolate btn-sm"
              onClick={() => { setForm(FORM_VACIO); setEditando(false); setMostrarForm(!mostrarForm); }}
            >
              + Nuevo Producto
            </button>
          )}
        </div>
      </div>

      {isAdmin && mostrarForm && (
        <form onSubmit={handleGuardar} className="card border-0 shadow-sm p-4 mb-4" noValidate>
          <h4>{editando ? 'Editar Producto' : 'Nuevo Producto'}</h4>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label small fw-bold">Codigo *</label>
              <input className={`form-control ${errores.codigo ? 'is-invalid' : ''}`} disabled={editando} value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} />
              {errores.codigo && <div className="invalid-feedback">{errores.codigo}</div>}
            </div>
            <div className="col-md-5">
              <label className="form-label small fw-bold">Nombre *</label>
              <input className={`form-control ${errores.nombre ? 'is-invalid' : ''}`} maxLength={100} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-bold">Categoria *</label>
              <select className="form-select" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })}>
                {categorias.map((c) => <option key={c.id} value={c.nombre}>{c.nombre}</option>)}
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">Precio (CLP, 0=FREE) *</label>
              <input type="number" step="0.01" className={`form-control ${errores.precio ? 'is-invalid' : ''}`} value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
              {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">Stock *</label>
              <input type="number" className={`form-control ${errores.stock ? 'is-invalid' : ''}`} value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
              {errores.stock && <div className="invalid-feedback">{errores.stock}</div>}
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">Stock Critico</label>
              <input type="number" className={`form-control ${errores.stockCritico ? 'is-invalid' : ''}`} value={form.stockCritico} onChange={(e) => setForm({ ...form, stockCritico: e.target.value })} />
              {errores.stockCritico && <div className="invalid-feedback">{errores.stockCritico}</div>}
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">URL Imagen (opcional)</label>
              <input className="form-control" value={form.imagen} onChange={(e) => setForm({ ...form, imagen: e.target.value })} />
            </div>
            <div className="col-12">
              <label className="form-label small fw-bold">Descripcion (opcional, max 500)</label>
              <textarea className={`form-control ${errores.descripcion ? 'is-invalid' : ''}`} rows={2} maxLength={500} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
              {errores.descripcion && <div className="invalid-feedback">{errores.descripcion}</div>}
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
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Codigo</th>
                <th>Nombre</th>
                <th>Categoria</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                {isAdmin && <th>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {visibles.map((p) => {
                const critico = p.stockCritico !== undefined && p.stock <= p.stockCritico;
                return (
                  <tr key={p.codigo}>
                    <td><code>{p.codigo}</code></td>
                    <td>{p.nombre}</td>
                    <td>{p.categoria}</td>
                    <td>{formatearCLP(p.precio)}</td>
                    <td>{p.stock}</td>
                    <td>
                      {critico
                        ? <span className="badge bg-danger">Stock Critico</span>
                        : <span className="badge bg-success">Normal</span>}
                    </td>
                    {isAdmin && (
                      <td>
                        <button className="btn btn-outline-primary btn-sm me-1" onClick={() => handleEditar(p)}>Editar</button>
                        <button className="btn btn-outline-danger btn-sm" onClick={() => handleEliminar(p.codigo)}>Eliminar</button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
