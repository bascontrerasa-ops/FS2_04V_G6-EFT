import React, { useState } from 'react';
import { validarContacto } from '../../utils/validators';
import { db } from '../../data/database';

export function ContactoPage() {
  const [form, setForm] = useState({ nombre: '', correo: '', comentario: '' });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const handleChange = (campo, valor) => {
    const next = { ...form, [campo]: valor };
    setForm(next);
    const { errores: err } = validarContacto(next);
    setErrores((prev) => ({ ...prev, [campo]: err[campo] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valido, errores: err } = validarContacto(form);
    setErrores(err);
    if (!valido) return;
    db.saveMensajeContacto(form);
    setEnviado(true);
    setForm({ nombre: '', correo: '', comentario: '' });
  };

  return (
    <main className="container py-4" style={{ maxWidth: '680px' }}>
      <div className="text-center mb-4">
        <i className="bi bi-cake2-fill fs-1 text-danger"></i>
        <h1>Contacto</h1>
        <p className="text-secondary-custom">Escribenos tus consultas sobre tortas personalizadas y pedidos especiales.</p>
      </div>
      <form onSubmit={handleSubmit} className="card border-0 shadow-sm p-4" noValidate>
        {enviado && (
          <div className="alert alert-success">Mensaje enviado correctamente. Te responderemos a la brevedad.</div>
        )}
        <div className="mb-3">
          <label htmlFor="contactoNombre" className="form-label fw-bold">Nombre completo *</label>
          <input
            id="contactoNombre"
            type="text"
            maxLength={100}
            className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
            value={form.nombre}
            onChange={(e) => handleChange('nombre', e.target.value)}
            autoComplete="name"
          />
          {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="contactoCorreo" className="form-label fw-bold">Correo electronico *</label>
          <input
            id="contactoCorreo"
            type="email"
            maxLength={100}
            placeholder="usuario@duoc.cl, @profesor.duoc.cl o @gmail.com"
            className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
            value={form.correo}
            onChange={(e) => handleChange('correo', e.target.value)}
            autoComplete="email"
          />
          {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="contactoComentario" className="form-label fw-bold">Comentario *</label>
          <textarea
            id="contactoComentario"
            rows={4}
            maxLength={500}
            className={`form-control ${errores.comentario ? 'is-invalid' : ''}`}
            value={form.comentario}
            onChange={(e) => handleChange('comentario', e.target.value)}
          />
          <div className="form-text">{form.comentario.length}/500 caracteres</div>
          {errores.comentario && <div className="invalid-feedback">{errores.comentario}</div>}
        </div>

        <button type="submit" className="btn btn-chocolate w-100">Enviar mensaje</button>
      </form>
    </main>
  );
}
