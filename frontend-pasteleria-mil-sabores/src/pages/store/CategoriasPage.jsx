import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiService } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { ProductCard } from '../../components/common/ProductCard';

export function CategoriasPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const { addToCart } = useCart();

  const catActiva = searchParams.get('cat') || 'Todas';

  useEffect(() => {
    apiService.getCategorias().then(setCategorias);
    apiService.getProductos().then(setProductos);
  }, []);

  const visibles = catActiva === 'Todas'
    ? productos
    : productos.filter((p) => p.categoria === catActiva);

  return (
    <main className="container py-4">
      <h1 className="mb-3">Categorias de Reposteria</h1>
      <div className="d-flex flex-wrap gap-2 mb-4">
        <button
          className={`btn btn-sm ${catActiva === 'Todas' ? 'btn-chocolate' : 'btn-outline-dark'}`}
          onClick={() => setSearchParams({})}
        >
          Todas ({productos.length})
        </button>
        {categorias.map((c) => (
          <button
            key={c.id}
            className={`btn btn-sm ${catActiva === c.nombre ? 'btn-chocolate' : 'btn-outline-dark'}`}
            onClick={() => setSearchParams({ cat: c.nombre })}
          >
            {c.nombre}
          </button>
        ))}
      </div>

      <h3 className="mb-3">{catActiva === 'Todas' ? 'Todos los productos por categoria' : catActiva}</h3>
      <div className="row g-4">
        {visibles.map((prod) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={prod.codigo}>
            <ProductCard producto={prod} onAddToCart={addToCart} />
          </div>
        ))}
      </div>
    </main>
  );
}
