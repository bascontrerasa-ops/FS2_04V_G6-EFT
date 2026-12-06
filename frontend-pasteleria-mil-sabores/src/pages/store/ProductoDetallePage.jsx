import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiService } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { formatearCLP } from '../../utils/validators';
import { ProductCard } from '../../components/common/ProductCard';

export function ProductoDetallePage() {
  const { codigo } = useParams();
  const { addToCart } = useCart();
  const [productos, setProductos] = useState([]);
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [tamano, setTamano] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    apiService.getProductos().then((list) => {
      setProductos(list);
      const found = list.find((p) => p.codigo === codigo);
      setProducto(found || null);
      if (found && found.tamanos?.length) {
        setTamano(found.tamanos[0]);
      }
    });
  }, [codigo]);

  if (!producto) {
    return (
      <main className="container py-5 text-center">
        <h2>Producto no encontrado</h2>
        <Link to="/productos" className="btn btn-chocolate mt-3">Volver al catalogo</Link>
      </main>
    );
  }

  const relacionados = productos
    .filter((p) => p.codigo !== producto.codigo && p.categoria === producto.categoria)
    .slice(0, 4);

  const handleAgregar = () => {
    addToCart(producto, Number(cantidad), { tamano, mensaje: mensaje.trim() });
    setFeedback('Producto agregado al carrito correctamente.');
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleCompartir = (red) => {
    const texto = encodeURIComponent(`Mira esta delicia en Pasteleria Mil Sabores: ${producto.nombre}`);
    const url = encodeURIComponent(window.location.href);
    const links = {
      whatsapp: `https://wa.me/?text=${texto}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`
    };
    window.open(links[red], '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="container py-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/productos">Productos</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{producto.nombre}</li>
        </ol>
      </nav>

      <div className="row g-4 bg-white p-4 rounded-4 shadow-sm mb-5">
        <div className="col-md-6">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid rounded-3 w-100"
            style={{ maxHeight: '420px', objectFit: 'cover' }}
          />
          <div className="mt-3 p-3 rounded-3" style={{ backgroundColor: '#FFF5E1' }}>
            <h6 className="mb-1"><i className="bi bi-book-half me-2"></i>Origen de la receta</h6>
            <p className="small mb-0">{producto.origen}</p>
          </div>
        </div>
        <div className="col-md-6">
          <span className="badge badge-oferta mb-2">{producto.categoria}</span>
          <span className="badge bg-light text-dark border ms-2">Codigo: {producto.codigo}</span>
          <h1 className="h2 mt-2">{producto.nombre}</h1>
          <p className="text-secondary-custom">{producto.descripcion}</p>
          <div className="mb-3">
            {producto.precioAnterior && (
              <span className="precio-descuento me-2">{formatearCLP(producto.precioAnterior)}</span>
            )}
            <span className="precio-actual fs-2">{formatearCLP(producto.precio)}</span>
          </div>
          <p className="small">
            Stock disponible: <strong>{producto.stock}</strong> unidades
          </p>

          {producto.tamanos?.length > 0 && (
            <div className="mb-3">
              <label htmlFor="selectTamano" className="form-label fw-bold small">Tamano / Porciones</label>
              <select
                id="selectTamano"
                className="form-select"
                value={tamano}
                onChange={(e) => setTamano(e.target.value)}
              >
                {producto.tamanos.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          )}

          {producto.personalizable && (
            <div className="mb-3">
              <label htmlFor="mensajeTorta" className="form-label fw-bold small">
                Mensaje personalizado sobre la torta (opcional, max. 80 caracteres)
              </label>
              <input
                id="mensajeTorta"
                type="text"
                maxLength={80}
                className="form-control"
                placeholder="Ej: Feliz Cumpleanos Maria!"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
              />
            </div>
          )}

          <div className="row g-2 align-items-end mb-3">
            <div className="col-4">
              <label htmlFor="cantProd" className="form-label fw-bold small">Cantidad</label>
              <input
                id="cantProd"
                type="number"
                min={1}
                max={producto.stock || 1}
                className="form-control"
                value={cantidad}
                onChange={(e) => setCantidad(Math.max(1, Number(e.target.value)))}
              />
            </div>
            <div className="col-8 d-grid">
              <button
                type="button"
                className="btn btn-chocolate btn-lg"
                onClick={handleAgregar}
                disabled={producto.stock <= 0}
              >
                <i className="bi bi-cart-plus me-2"></i>Anadir al carrito
              </button>
            </div>
          </div>

          {feedback && <div className="alert alert-success py-2">{feedback}</div>}

          <div className="border-top pt-3 mt-3">
            <span className="small fw-bold me-2">Compartir producto:</span>
            <button type="button" className="btn btn-outline-success btn-sm me-2" onClick={() => handleCompartir('whatsapp')}>
              <i className="bi bi-whatsapp me-1"></i>WhatsApp
            </button>
            <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => handleCompartir('facebook')}>
              <i className="bi bi-facebook me-1"></i>Facebook
            </button>
          </div>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section>
          <h3 className="mb-3">Productos Relacionados</h3>
          <div className="row g-4">
            {relacionados.map((rel) => (
              <div className="col-sm-6 col-md-3" key={rel.codigo}>
                <ProductCard producto={rel} onAddToCart={addToCart} />
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
