import axios from 'axios';
import { db } from '../data/database';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

export const http = axios.create({
  baseURL: API_URL,
  timeout: 4000,
  headers: { 'Content-Type': 'application/json' }
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem('pms_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('pms_token');
    }
    return Promise.reject(error);
  }
);

export const apiService = {
  // Autenticacion
  async login(correo, password) {
    try {
      const { data } = await http.post('/auth/login', { correo, password });
      if (data.token) {
        localStorage.setItem('pms_token', data.token);
      }
      return data.usuario;
    } catch {
      const usuarios = db.getUsuarios();
      const found = usuarios.find(
        (u) => u.correo.toLowerCase() === correo.toLowerCase() && u.password === password
      );
      if (!found) {
        throw new Error('Correo o contrasena incorrectos.');
      }
      localStorage.setItem('pms_token', 'local-demo-jwt-' + found.id);
      return found;
    }
  },

  async register(nuevoUsuario) {
    try {
      const { data } = await http.post('/auth/register', nuevoUsuario);
      if (data.token) {
        localStorage.setItem('pms_token', data.token);
      }
      return data.usuario;
    } catch {
      const usuarios = db.getUsuarios();
      if (usuarios.some((u) => u.correo.toLowerCase() === nuevoUsuario.correo.toLowerCase())) {
        throw new Error('El correo ya se encuentra registrado.');
      }
      const creado = db.saveUsuario({ ...nuevoUsuario, rol: nuevoUsuario.rol || 'Cliente' });
      localStorage.setItem('pms_token', 'local-demo-jwt-' + creado.id);
      return creado;
    }
  },

  // Productos
  async getProductos() {
    try {
      const { data } = await http.get('/productos');
      return data;
    } catch {
      return db.getProductos();
    }
  },

  async saveProducto(producto, isEdit = false) {
    try {
      if (isEdit) {
        const { data } = await http.put(`/productos/${producto.codigo}`, producto);
        return data;
      }
      const { data } = await http.post('/productos', producto);
      return data;
    } catch {
      return db.saveProducto(producto);
    }
  },

  async deleteProducto(codigo) {
    try {
      await http.delete(`/productos/${codigo}`);
      return true;
    } catch {
      db.deleteProducto(codigo);
      return true;
    }
  },

  // Categorias
  async getCategorias() {
    try {
      const { data } = await http.get('/categorias');
      return data;
    } catch {
      return db.getCategorias();
    }
  },

  async saveCategoria(categoria) {
    try {
      if (categoria.id) {
        const { data } = await http.put(`/categorias/${categoria.id}`, categoria);
        return data;
      }
      const { data } = await http.post('/categorias', categoria);
      return data;
    } catch {
      return db.saveCategoria(categoria);
    }
  },

  async deleteCategoria(id) {
    try {
      await http.delete(`/categorias/${id}`);
      return true;
    } catch {
      db.deleteCategoria(id);
      return true;
    }
  },

  // Usuarios
  async getUsuarios() {
    try {
      const { data } = await http.get('/usuarios');
      return data;
    } catch {
      return db.getUsuarios();
    }
  },

  async saveUsuario(usuario) {
    try {
      if (usuario.id) {
        const { data } = await http.put(`/usuarios/${usuario.id}`, usuario);
        return data;
      }
      const { data } = await http.post('/usuarios', usuario);
      return data;
    } catch {
      return db.saveUsuario(usuario);
    }
  },

  async deleteUsuario(id) {
    try {
      await http.delete(`/usuarios/${id}`);
      return true;
    } catch {
      db.deleteUsuario(id);
      return true;
    }
  },

  // Boletas / Ordenes
  async getOrdenes() {
    try {
      const { data } = await http.get('/boletas');
      return data;
    } catch {
      return db.getOrdenes();
    }
  },

  async createOrden(orden) {
    try {
      const { data } = await http.post('/boletas', orden);
      return data;
    } catch {
      return db.createOrden(orden);
    }
  },

  async updateOrdenEstado(id, estado) {
    try {
      const { data } = await http.patch(`/boletas/${id}/estado`, { estado });
      return data;
    } catch {
      return db.updateOrdenEstado(id, estado);
    }
  }
};
