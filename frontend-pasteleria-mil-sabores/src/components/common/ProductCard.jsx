import React from 'react';
import { Link } from 'react-router-dom';
import { formatearCLP } from '../../utils/validators';
import { ActionButton } from './ActionButton';

export function ProductCard({ producto, onAddToCart }) {
  const stockCritico = producto.stockCritico !== undefined && producto.stock <= producto.stockCritico;

  return (
    <article className="card card-producto h-100">
      <Link to={`/productos/${producto.codigo}`} className="text-decoration-none">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="card-img-top"
          style={{ height: '195px', objectFit: 'cover' }}
        />
      </Link>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <span className="badge badge-oferta">{producto.categoria}</span>
          {producto.enOferta && <span className="badge badge-chocolate">Oferta</span>}
        </div>
        <h5 className="card-title mt-1">
          <Link to={`/productos/${producto.codigo}`} className="text-decoration-none text-dark">
            {producto.nombre}
          </Link>
        </h5>
        <p className="card-text small text-secondary-custom flex-grow-1">
          {producto.descripcion}
        </p>
        {stockCritico && (
          <p className="small text-danger fw-bold mb-1">
            Ultimas {producto.stock} unidades disponibles
          </p>
        )}
        <div className="mb-2">
          {producto.precioAnterior && (
            <span className="precio-descuento me-2">{formatearCLP(producto.precioAnterior)}</span>
          )}
          <span className="precio-actual">{formatearCLP(producto.precio)}</span>
        </div>
        <div className="d-flex gap-2">
          <ActionButton
            label="Anadir al carrito"
            onClick={() => onAddToCart(producto)}
            disabled={producto.stock <= 0}
            className="btn-sm flex-grow-1"
          />
          <Link to={`/productos/${producto.codigo}`} className="btn btn-outline-secondary btn-sm">
            Ver
          </Link>
        </div>
      </div>
    </article>
  );
}
