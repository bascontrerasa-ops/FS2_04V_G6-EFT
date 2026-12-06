import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { calcularBeneficiosCompra, formatearCLP } from '../../utils/validators';

export function CarritoPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const { usuario } = useAuth();
  const [cupon, setCupon] = useState(usuario?.codigoPromo || '');
  const [cuponAplicado, setCuponAplicado] = useState(usuario?.codigoPromo || '');
  const navigate = useNavigate();

  const resumen = calcularBeneficiosCompra(usuario, items, cuponAplicado);

  const handleAplicarCupon = (e) => {
    e.preventDefault();
    setCuponAplicado(cupon.trim().toUpperCase());
  };

  return (
    <main className="container py-4">
      <h1 className="mb-4">Mi Carrito de Compras</h1>
      {items.length === 0 ? (
        <div className="card p-5 text-center border-0 shadow-sm">
          <h4>Tu carrito esta vacio</h4>
          <p className="text-secondary-custom">Explora nuestras tortas artesanales y postres tradicionales.</p>
          <div>
            <Link to="/productos" className="btn btn-chocolate">Ir al catalogo</Link>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm p-3">
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Precio</th>
                      <th>Cantidad</th>
                      <th>Subtotal</th>
                      <th>Accion</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((it, idx) => (
                      <tr key={`${it.codigo}-${idx}`}>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={it.imagen}
                              alt={it.nombre}
                              className="rounded"
                              style={{ width: '56px', height: '56px', objectFit: 'cover' }}
                            />
                            <div>
                              <strong>{it.nombre}</strong>
                              <div className="small text-secondary-custom">Tamano: {it.tamano}</div>
                              {it.mensaje && <div className="small text-danger">Dedicatoria: "{it.mensaje}"</div>}
                            </div>
                          </div>
                        </td>
                        <td>{formatearCLP(it.precio)}</td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-secondary" onClick={() => updateQuantity(idx, -1)}>-</button>
                            <span className="btn btn-light disabled">{it.cantidad}</span>
                            <button className="btn btn-outline-secondary" onClick={() => updateQuantity(idx, 1)}>+</button>
                          </div>
                        </td>
                        <td className="fw-bold">{formatearCLP(it.precio * it.cantidad)}</td>
                        <td>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => removeItem(idx)}>
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 text-end">
                <button className="btn btn-outline-secondary btn-sm" onClick={clearCart}>Limpiar carrito</button>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm p-4">
              <h4 className="mb-3">Resumen de Compra</h4>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>{formatearCLP(resumen.subtotal)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 text-success">
                <span>Descuentos aplicados</span>
                <span>-{formatearCLP(resumen.descuento)}</span>
              </div>
              {resumen.detalles.length > 0 && (
                <ul className="small text-success ps-3 mb-2">
                  {resumen.detalles.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              )}
              <div className="d-flex justify-content-between border-top pt-2 mb-3 fs-5 fw-bold">
                <span>TOTAL</span>
                <span>{formatearCLP(resumen.total)}</span>
              </div>

              <form onSubmit={handleAplicarCupon} className="input-group input-group-sm mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Cupon (Ej: FELICES50)"
                  value={cupon}
                  onChange={(e) => setCupon(e.target.value)}
                />
                <button className="btn btn-rosa" type="submit">Aplicar</button>
              </form>

              <button
                className="btn btn-chocolate w-100 btn-lg"
                onClick={() => navigate('/comprar', { state: { cuponAplicado } })}
              >
                Continuar al Pago
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
