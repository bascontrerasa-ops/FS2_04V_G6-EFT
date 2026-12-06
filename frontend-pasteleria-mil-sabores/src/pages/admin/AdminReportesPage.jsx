import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { apiService } from '../../services/api';
import { formatearCLP } from '../../utils/validators';

export function AdminReportesPage() {
  const [ordenes, setOrdenes] = useState([]);
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    apiService.getOrdenes().then(setOrdenes);
    apiService.getProductos().then(setProductos);
  }, []);

  const totalVentas = ordenes.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const valorInventario = productos.reduce((sum, p) => sum + Number(p.precio) * Number(p.stock), 0);
  const criticos = productos.filter((p) => p.stockCritico !== undefined && p.stock <= p.stockCritico);

  return (
    <AdminLayout>
      <h1 className="mb-3">Reportes Operativos</h1>
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4">
            <small className="text-secondary-custom">Total Ventas Registradas</small>
            <h2 className="mb-0">{formatearCLP(totalVentas)}</h2>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4">
            <small className="text-secondary-custom">Valorizacion de Inventario Actual</small>
            <h2 className="mb-0">{formatearCLP(valorInventario)}</h2>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm p-4">
        <h4 className="mb-3">Alerta de Productos con Stock Critico ({criticos.length})</h4>
        <ul className="list-group">
          {criticos.map((p) => (
            <li key={p.codigo} className="list-group-item d-flex justify-content-between align-items-center">
              <span><strong>{p.codigo}</strong> - {p.nombre}</span>
              <span className="badge bg-danger">Stock: {p.stock} (Min: {p.stockCritico})</span>
            </li>
          ))}
        </ul>
      </div>
    </AdminLayout>
  );
}
