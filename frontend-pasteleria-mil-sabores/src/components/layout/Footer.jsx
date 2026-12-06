import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  const [emailNews, setEmailNews] = useState('');
  const [suscrito, setSuscrito] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailNews.trim()) {
      setSuscrito(true);
      setEmailNews('');
    }
  };

  return (
    <footer className="footer-pasteleria py-4 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h4 className="heading-script text-white">Pasteleria Mil Sabores</h4>
            <p className="small mb-2">
              50 anos endulzando la vida en Chile. Participantes del Record Guinness 1995 por la torta mas grande del mundo.
            </p>
            <p className="small mb-0">Cada compra apoya a los estudiantes de Gastronomia de Duoc UC.</p>
          </div>
          <div className="col-md-4">
            <h6 className="text-white">Navegacion</h6>
            <ul className="list-unstyled small">
              <li><Link to="/productos">Catalogo de Tortas y Postres</Link></li>
              <li><Link to="/categorias">Categorias</Link></li>
              <li><Link to="/ofertas">Ofertas y Beneficios</Link></li>
              <li><Link to="/blogs">Blog de Reposteria</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="text-white">Suscribete a nuestras novedades</h6>
            <form onSubmit={handleSubscribe} className="d-flex gap-2 mt-2">
              <input
                type="email"
                className="form-control form-control-sm"
                placeholder="tu.correo@duoc.cl"
                value={emailNews}
                onChange={(e) => setEmailNews(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-rosa btn-sm">Suscribir</button>
            </form>
            {suscrito && <p className="small text-warning mt-2 mb-0">Gracias por suscribirte a Mil Sabores.</p>}
          </div>
        </div>
        <div className="border-top border-secondary mt-3 pt-3 text-center small">
          Pasteleria Mil Sabores &copy; 2026 - Proyecto Fullstack II (DSY1104) Duoc UC
        </div>
      </div>
    </footer>
  );
}
