import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { formatearCLP } from '../../utils/validators';

export function CompraExitosaPage() {
  const { state } = useLocation();
  const [correoEnviado, setCorreoEnviado] = useState(false);
  const orden = state?.orden;

  if (!orden) {
    return (
      <main className="container py-5 text-center">
        <h2>No hay una compra reciente para mostrar</h2>
        <Link to="/productos" className="btn btn-chocolate mt-3">Volver a la tienda</Link>
      </main>
    );
  }

  return (
    <main className="container py-4">
      <div className="card border-0 shadow-sm p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="text-success mb-0">
            <i className="bi bi-check-circle-fill me-2"></i>
            Se ha realizado la compra nro #{orden.id}
          </h2>
          <span className="badge bg-success">{orden.estado}</span>
        </div>
        <p className="mb-1"><strong>Cliente:</strong> {orden.clienteNombre} ({orden.clienteCorreo})</p>
        <p className="mb-1"><strong>Direccion de entrega:</strong> {orden.direccion}</p>
        <p className="mb-3"><strong>Fecha preferida de entrega:</strong> {orden.fechaEntrega}</p>

        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {orden.items.map((it, i) => (
              <tr key={i}>
                <td>{it.nombre} {it.mensaje ? `(Dedicatoria: ${it.mensaje})` : ''}</td>
                <td>{formatearCLP(it.precio)}</td>
                <td>{it.cantidad}</td>
                <td>{formatearCLP(it.precio * it.cantidad)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-end fs-4 fw-bold mb-3">Total pagado: {formatearCLP(orden.total)}</div>
        {correoEnviado && <div className="alert alert-success py-2">Boleta enviada al correo {orden.clienteCorreo}.</div>}

        <div className="d-flex gap-2 justify-content-center flex-wrap">
          <button className="btn btn-danger" onClick={() => window.print()}>
            <i className="bi bi-printer me-1"></i>Imprimir boleta en PDF
          </button>
          <button className="btn btn-success" onClick={() => setCorreoEnviado(true)}>
            <i className="bi bi-envelope-check me-1"></i>Enviar boleta por email
          </button>
          <Link to="/productos" className="btn btn-chocolate">Seguir comprando</Link>
        </div>
      </div>
    </main>
  );
}
