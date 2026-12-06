import React from 'react';
import { Link } from 'react-router-dom';
import { BLOGS_INICIALES } from '../../data/database';

export function BlogsPage() {
  return (
    <main className="container py-4">
      <h1 className="mb-4">Noticias y Blog de Reposteria</h1>
      <div className="d-flex flex-column gap-4">
        {BLOGS_INICIALES.map((blog) => (
          <article className="card border-0 shadow-sm overflow-hidden" key={blog.id}>
            <div className="row g-0 align-items-center">
              <div className="col-md-7 p-4">
                <small className="text-secondary-custom">{blog.fecha} | {blog.autor}</small>
                <h3 className="mt-1">{blog.titulo}</h3>
                <p>{blog.resumen}</p>
                <Link to={`/blogs/${blog.id}`} className="btn btn-chocolate btn-sm">Ver articulo completo</Link>
              </div>
              <div className="col-md-5">
                <img
                  src={blog.imagen}
                  alt={blog.titulo}
                  className="img-fluid h-100 w-100"
                  style={{ minHeight: '220px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
