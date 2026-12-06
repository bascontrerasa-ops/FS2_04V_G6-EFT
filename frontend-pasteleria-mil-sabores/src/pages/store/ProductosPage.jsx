import React, { useEffect, useState } from 'react';
import { apiService } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { ProductCard } from '../../components/common/ProductCard';

export function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSel, setCategoriaSel] = useState('Todas');
  const [tipoSel, setTipoSel] = useState('Todos');
  const { addToCart } = useCart();

  useEffect(() => {
    apiService.getProductos().then(setProductos);
    apiService.getCategorias().then(setCategorias);
  }, []);

  const filtrados = productos.filter((p) => {
    const matchTexto =
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (p.descripcion || '').toLowerCase().includes(busqueda.toLowerCase()) ||
      p.codigo.toLowerCase().includes(busqueda.toLowerCase());
    const matchCat = categoriaSel === 'Todas' || p.categoria === categoriaSel;
    const matchTipo = tipoSel === 'Todos' || p.tipoTorta === tipoSel;
    return matchTexto && matchCat && matchTipo;
  });

  return (
    <main className="container py-4">
      <h1 className="mb-3">Catalogo de Productos</h1>
      <section className="card p-3 mb-4 border-0 shadow-sm">
        <div className="row g-3">
          <div className="col-md-5">
            <label htmlFor="buscarProd" className="form-label small fw-bold">Buscar producto</label>
            <input
              id="buscarProd"
              type="search"
              className="form-control"
              placeholder="Ej: Chocolate, Sin Azucar, TC001..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <label htmlFor="filtroCat" className="form-label small fw-bold">Categoria</label>
            <select
              id="filtroCat"
              className="form-select"
              value={categoriaSel}
              onChange={(e) => setCategoriaSel(e.target.value)}
            >
              <option value="Todas">Todas las categorias</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.nombre}>{c.nombre}</option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <label htmlFor="filtroTipo" className="form-label small fw-bold">Tipo de formato</label>
            <select
              id="filtroTipo"
              className="form-select"
              value={tipoSel}
              onChange={(e) => setTipoSel(e.target.value)}
            >
              <option value="Todos">Todos los tipos</option>
              <option value="Cuadrada">Torta Cuadrada</option>
              <option value="Circular">Torta Circular</option>
              <option value="Individual">Postre / Individual</option>
            </select>
          </div>
        </div>
      </section>

      <div className="row g-4">
        {filtrados.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-warning">No se encontraron productos con los filtros seleccionados.</div>
          </div>
        ) : (
          filtrados.map((prod) => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={prod.codigo}>
              <ProductCard producto={prod} onAddToCart={addToCart} />
            </div>
          ))
        )}
      </div>
    </main>
  );
}
