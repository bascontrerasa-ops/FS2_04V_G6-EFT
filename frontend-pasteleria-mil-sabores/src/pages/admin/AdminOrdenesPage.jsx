import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { formatearCLP } from '../../utils/validators';
import { useAuth } from '../../context/AuthContext';

export function AdminOrdenesPage() {
  const { isAdmin } = useAuth();
  const [ordenes, setOrdenes] = useState([]);
  const [detalle, setDetalle] = useState(null);

  const cargar = () => apiService.getOrdenes().then(setOrdenes);
  useEffect(() => { cargar(); }, []);

  const handleEstado = async (id, estado) => {
    await apiService.updateOrdenEstado(id, estado);
    cargar();
  };

  return (
    <AdminLayout>
      <h1 className="mb-3">Ordenes y Boletas</h1>
      <div className="card border-0 shadow-sm p-3 mb-4">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr><th>Nro Orden</th><th>Fecha</th><th>Cliente</th><th>Total</th><th>Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {ordenes.map((o) => (
                <tr key={o.id}>
                  <td><code>{o.id}</code></td>
                  <td>{o.fecha}</td>
                  <td>{o.clienteNombre}</td>
                  <td className="fw-bold">{formatearCLP(o.total)}</td>
                  <td>
                    {isAdmin ? (
                      <select
                        className="form-select form-select-sm"
                        value={o.estado}
                        onChange={(e) => handleEstado(o.id, e.target.value)}
                      >
                        <option value="En Preparación">En Preparación</option>
                        <option value="Horneado">Horneado</option>
                        <option value="En Camino">En Camino</option>
                        <option value="Entregado">Entregado</option>
                      </select>
                    ) : (
                      <span className="badge badge-chocolate">{o.estado}</span>
                    )}
                  </td>
                  <td>
                    <button className="btn btn-outline-dark btn-sm" onClick={() => setDetalle(o)}>Ver boleta</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {detalle && (
        <div className="card border-0 shadow-sm p-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h4>Detalle Boleta #{detalle.id}</h4>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => setDetalle(null)}>Cerrar</button>
          </div>
          <p className="mb-1"><strong>Cliente:</strong> {detalle.clienteNombre} ({detalle.clienteCorreo})</p>
          <p className="mb-3"><strong>Direccion:</strong> {detalle.direccion}</p>
          <table className="table table-sm table-bordered">
            <thead><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr></thead>
            <tbody>
              {detalle.items.map((it, i) => (
                <tr key={i}>
                  <td>{it.nombre}</td>
                  <td>{formatearCLP(it.precio)}</td>
                  <td>{it.cantidad}</td>
                  <td>{formatearCLP(it.precio * it.cantidad)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-end fw-bold">Total: {formatearCLP(detalle.total)}</div>
        </div>
      )}
    </AdminLayout>
  );
}
