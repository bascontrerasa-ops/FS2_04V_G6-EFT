import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { ActionButton } from '../src/components/common/ActionButton';

describe('Componente ActionButton (Pruebas de Props y Eventos)', () => {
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

  it('renderiza la etiqueta recibida por props y dispara onClick al hacer clic', () => {
    const onClickSpy = jasmine.createSpy('onClick');
    act(() => {
      root.render(<ActionButton label="Anadir al carrito" onClick={onClickSpy} />);
    });

    const button = container.querySelector('button');
    expect(button).not.toBeNull();
    expect(button.textContent).toBe('Anadir al carrito');

    act(() => {
      button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    expect(onClickSpy).toHaveBeenCalledTimes(1);
  });
});
