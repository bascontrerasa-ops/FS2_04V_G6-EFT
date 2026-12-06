import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { ProductCard } from '../src/components/common/ProductCard';

describe('Componente ProductCard (Renderizado de Datos y Eventos)', () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it('renderiza nombre, precio y alerta de stock critico correctamente', () => {
    const mockProd = {
      codigo: 'TT002',
      nombre: 'Torta Circular de Manjar',
      categoria: 'Tortas Circulares',
      descripcion: 'Torta tradicional chilena con manjar y nueces.',
      precio: 42000,
      stock: 4,
      stockCritico: 5,
      imagen: 'https://example.com/torta.jpg'
    };
    const addSpy = jasmine.createSpy('addToCart');

    act(() => {
      root.render(
        <MemoryRouter>
          <ProductCard producto={mockProd} onAddToCart={addSpy} />
        </MemoryRouter>
      );
    });

    expect(container.textContent).toContain('Torta Circular de Manjar');
    expect(container.textContent).toContain('Ultimas 4 unidades disponibles');

    const btn = container.querySelector('button');
    act(() => {
      btn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    expect(addSpy).toHaveBeenCalledWith(mockProd);
  });
});
