import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOGS_INICIALES } from '../../data/database';

export function BlogDetallePage() {
  const { id } = useParams();
  const blog = BLOGS_INICIALES.find((b) => String(b.id) === String(id));

  if (!blog) {
    return (
      <main className="container py-5 text-center">
        <h2>Articulo no encontrado</h2>
        <Link to="/blogs" className="btn btn-chocolate mt-3">Volver al blog</Link>
      </main>
    );
  }

  return (
    <main className="container py-4">
      <Link to="/blogs" className="btn btn-outline-secondary btn-sm mb-3">Volver a Blogs</Link>
      <article className="card border-0 shadow-sm p-4">
        <small className="text-secondary-custom">{blog.fecha} | {blog.autor}</small>
        <h1 className="mt-2 mb-3">{blog.titulo}</h1>
        <img
          src={blog.imagen}
          alt={blog.titulo}
          className="img-fluid rounded-3 mb-4"
          style={{ maxHeight: '380px', width: '100%', objectFit: 'cover' }}
        />
        {blog.contenido.map((parrafo, idx) => (
          <p key={idx} className="fs-6">{parrafo}</p>
        ))}
      </article>
    </main>
  );
}
