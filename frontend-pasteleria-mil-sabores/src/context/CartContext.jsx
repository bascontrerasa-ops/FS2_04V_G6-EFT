import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);
const CART_KEY = 'pms_carrito';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (producto, cantidad = 1, opciones = {}) => {
    const mensaje = opciones.mensaje || '';
    const tamano = opciones.tamano || (producto.tamanos?.[0] || 'Estandar');
    setItems((prev) => {
      const idx = prev.findIndex(
        (it) => it.codigo === producto.codigo && it.tamano === tamano && it.mensaje === mensaje
      );
      if (idx >= 0) {
        const updated = [...prev];
        const nuevaCant = Math.min(producto.stock || 99, updated[idx].cantidad + cantidad);
        updated[idx] = { ...updated[idx], cantidad: nuevaCant };
        return updated;
      }
      return [
        ...prev,
        {
          codigo: producto.codigo,
          nombre: producto.nombre,
          categoria: producto.categoria,
          precio: producto.precio,
          imagen: producto.imagen,
          stock: producto.stock,
          cantidad: Math.min(producto.stock || 99, cantidad),
          tamano,
          mensaje
        }
      ];
    });
  };

  const updateQuantity = (index, delta) => {
    setItems((prev) =>
      prev
        .map((it, i) => {
          if (i !== index) return it;
          const next = it.cantidad + delta;
          if (next <= 0) return null;
          return { ...it, cantidad: Math.min(it.stock || 99, next) };
        })
        .filter(Boolean)
    );
  };

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, it) => sum + it.cantidad, 0);
  const subtotal = items.reduce((sum, it) => sum + Number(it.precio) * it.cantidad, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, updateQuantity, removeItem, clearCart, totalItems, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
