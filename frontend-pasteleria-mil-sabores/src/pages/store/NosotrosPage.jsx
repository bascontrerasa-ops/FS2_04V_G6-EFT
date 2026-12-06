import React from 'react';

export function NosotrosPage() {
  return (
    <main className="container py-4">
      <h1 className="mb-4">Sobre Pasteleria Mil Sabores</h1>
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h3>Nuestra Historia (50 Aniversario)</h3>
            <p>
              Pasteleria 1000 Sabores celebra su 50 aniversario como un referente en la reposteria chilena.
              En 1995 participamos en la creacion de la torta mas grande del mundo, un hito reconocido por el Record Guinness.
            </p>
            <p className="mb-0">
              Hoy renovamos nuestra plataforma de ventas online para llevar tortas personalizadas, postres individuales
              y opciones sin azucar, sin gluten y veganas a todo Chile.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h3>Mision</h3>
            <p>
              Ofrecer una experiencia dulce y memorable a nuestros clientes, proporcionando tortas y productos de reposteria
              de alta calidad para todas las ocasiones, mientras celebramos nuestras raices historicas y fomentamos la creatividad.
            </p>
            <h3>Vision</h3>
            <p className="mb-0">
              Convertirnos en la tienda online lider de productos de reposteria en Chile, conocida por nuestra innovacion,
              calidad y el impacto positivo en la formacion de nuevos talentos en gastronomia.
            </p>
          </div>
        </div>
      </div>

      <section className="card border-0 shadow-sm p-4 mb-4">
        <h3 className="mb-3">Nuestro Taller de Reposteria</h3>
        <div className="ratio ratio-16x9">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Historia y elaboracion artesanal Pasteleria Mil Sabores"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      <section className="card border-0 shadow-sm p-4">
        <h3 className="mb-3">Equipo de Desarrollo</h3>
        <p className="mb-0">
          Plataforma desarrollada en la asignatura <strong>DSY1104 Desarrollo Fullstack II - Duoc UC</strong>, integrando
          frontend en React + Bootstrap 5, pruebas unitarias con Jasmine/Karma y backend REST seguro en Spring Boot + JWT.
        </p>
      </section>
    </main>
  );
}
