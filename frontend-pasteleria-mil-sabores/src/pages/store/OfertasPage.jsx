import React, { useEffect, useState } from 'react';
import { apiService } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { ProductCard } from '../../components/common/ProductCard';

export function OfertasPage() {
  const [productos, setProductos] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    apiService.getProductos().then((list) => setProductos(list.filter((p) => p.enOferta)));
  }, []);

  return (
    <main className="container py-4">
      <h1 className="mb-3">Ofertas y Promociones Especiales</h1>
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-3 h-100 bg-white">
            <h5 className="text-danger">50% Mayores de 50 Anos</h5>
            <p className="small mb-0">Al registrarte con tu fecha de nacimiento, obtienes automaticamente 50% de descuento en todos nuestros productos.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-3 h-100 bg-white">
            <h5 className="text-danger">Codigo FELICES50</h5>
            <p className="small mb-0">Registrate o aplica el cupon FELICES50 en tu carrito para recibir un 10% de descuento de por vida.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-3 h-100 bg-white">
            <h5 className="text-danger">Cumpleanos Duoc UC</h5>
            <p className="small mb-0">Estudiantes registrados con correo institucional @duoc.cl reciben una torta gratis el dia de su cumpleanos.</p>
          </div>
        </div>
      </div>

      <h3 className="mb-3">Productos en Oferta</h3>
      <div className="row g-4">
        {productos.map((prod) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={prod.codigo}>
            <ProductCard producto={prod} onAddToCart={addToCart} />
          </div>
        ))}
      </div>
    </main>
  );
}
