import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { formatearCLP } from '../../utils/validators';

export function CompraErrorPage() {
  const { state } = useLocation();
  const orden = state?.orden;

  return (
    <main className="container py-4">
      <div className="card border-0 shadow-sm p-4 text-center">
        <h2 className="text-danger mb-2">
          <i className="bi bi-x-circle-fill me-2"></i>No se pudo realizar el pago
        </h2>
        <p className="text-secondary-custom">
          Ocurrio un problema al procesar la transaccion. Tus productos siguen guardados en el carrito.
        </p>
        {orden && (
          <p className="fw-bold">Monto intentado: {formatearCLP(orden.total)}</p>
        )}
        <div className="mt-3">
          <Link to="/comprar" className="btn btn-success btn-lg">Volver a realizar el pago</Link>
        </div>
      </div>
    </main>
  );
}
