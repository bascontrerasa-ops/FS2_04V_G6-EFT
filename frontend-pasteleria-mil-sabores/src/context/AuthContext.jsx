import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { db } from '../data/database';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const saved = localStorage.getItem('pms_session_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (usuario) {
      localStorage.setItem('pms_session_user', JSON.stringify(usuario));
    } else {
      localStorage.removeItem('pms_session_user');
      localStorage.removeItem('pms_token');
    }
  }, [usuario]);

  const login = async (correo, password) => {
    const user = await apiService.login(correo, password);
    setUsuario(user);
    return user;
  };

  const register = async (datos) => {
    const user = await apiService.register(datos);
    setUsuario(user);
    return user;
  };

  const updateProfile = async (datosActualizados) => {
    const updated = await apiService.saveUsuario({ ...usuario, ...datosActualizados });
    setUsuario(updated);
    return updated;
  };

  const logout = () => {
    setUsuario(null);
  };

  const value = {
    usuario,
    login,
    register,
    updateProfile,
    logout,
    isAuthenticated: Boolean(usuario),
    isAdmin: usuario?.rol === 'Administrador',
    isVendedor: usuario?.rol === 'Vendedor',
    isCliente: usuario?.rol === 'Cliente',
    canAccessAdmin: usuario?.rol === 'Administrador' || usuario?.rol === 'Vendedor'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
