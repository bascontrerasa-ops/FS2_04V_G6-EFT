import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { ProductCard } from '../../components/common/ProductCard';

export function HomePage() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    apiService.getProductos().then(setProductos);
    apiService.getCategorias().then(setCategorias);
  }, []);

  const destacados = productos.slice(0, 8);

  return (
    <main className="container py-4">
      <section className="hero-banner p-4 p-md-5 mb-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <span className="badge badge-chocolate mb-2">50 Aniversario - Record Guinness 1995</span>
            <h1 className="display-5 mb-3">Celebra la dulzura de la vida con Pasteleria Mil Sabores</h1>
            <p className="lead">
              Medio siglo horneando tradicion chilena. Personaliza tu torta, disfruta 50% de descuento si eres mayor de 50 anos,
              usa el codigo <strong>FELICES50</strong> para un 10% de por vida o celebra tu cumpleanos con torta gratis si eres estudiante Duoc UC.
            </p>
            <div className="d-flex gap-2 flex-wrap mt-3">
              <Link to="/productos" className="btn btn-chocolate btn-lg">Ver productos</Link>
              <Link to="/ofertas" className="btn btn-rosa btn-lg">Ver ofertas</Link>
            </div>
          </div>
          <div className="col-lg-5 text-center">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"
              alt="Torta artesanal Pasteleria Mil Sabores"
              className="img-fluid rounded-4 shadow"
              style={{ maxHeight: '320px', width: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="mb-0">Nuestras Categorias</h2>
          <Link to="/categorias" className="btn btn-outline-dark btn-sm">Ver todas</Link>
        </div>
        <div className="row g-3">
          {categorias.slice(0, 4).map((cat) => (
            <div className="col-6 col-md-3" key={cat.id}>
              <Link to={`/categorias?cat=${encodeURIComponent(cat.nombre)}`} className="text-decoration-none">
                <div className="card card-producto p-3 text-center h-100">
                  <i className="bi bi-cake fs-2 text-danger mb-2"></i>
                  <h6 className="mb-1">{cat.nombre}</h6>
                  <small className="text-secondary-custom">{cat.descripcion}</small>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="mb-0">Productos Destacados</h2>
          <Link to="/productos" className="btn btn-outline-dark btn-sm">Catalogo completo</Link>
        </div>
        <div className="row g-4">
          {destacados.map((prod) => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={prod.codigo}>
              <ProductCard producto={prod} onAddToCart={addToCart} />
            </div>
          ))}
        </div>
      </section>

      <section className="card border-0 shadow-sm p-4 bg-white rounded-4">
        <div className="row align-items-center g-3">
          <div className="col-md-8">
            <h3>Impacto Comunitario y Talento Local</h3>
            <p className="mb-0 text-secondary-custom">
              Cada pedido en Pasteleria Mil Sabores impulsa talleres, practicas profesionales y becas para nuevos talentos
              de la Escuela de Gastronomia de Duoc UC, preservando las recetas tradicionales de nuestro pais.
            </p>
          </div>
          <div className="col-md-4 text-md-end">
            <Link to="/nosotros" className="btn btn-chocolate">Conoce nuestra historia</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
