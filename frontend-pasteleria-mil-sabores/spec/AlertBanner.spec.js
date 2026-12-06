import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { AlertBanner } from '../src/components/common/AlertBanner';

describe('Componente AlertBanner (Renderizado Condicional)', () => {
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

  it('no renderiza nada cuando no hay mensaje de error', () => {
    act(() => {
      root.render(<AlertBanner message="" />);
    });
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  it('muestra el mensaje cuando existe un error presente', () => {
    act(() => {
      root.render(<AlertBanner message="Credenciales invalidas" />);
    });
    const alert = container.querySelector('[role="alert"]');
    expect(alert).not.toBeNull();
    expect(alert.textContent).toContain('Credenciales invalidas');
  });
});
