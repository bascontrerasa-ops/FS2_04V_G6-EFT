import {
  validarRun,
  validarCorreo,
  validarPassword,
  validarProducto,
  calcularBeneficiosCompra,
  formatearCLP
} from '../src/utils/validators';

describe('Validaciones y Reglas de Negocio - Pasteleria Mil Sabores', () => {
  it('valida correctamente un RUN chileno sin puntos ni guion', () => {
    expect(validarRun('19011022K').valido).toBeTrue();
    expect(validarRun('19.011.022-K').valido).toBeFalse();
    expect(validarRun('190110221').valido).toBeFalse();
  });

  it('permite solo correos de los dominios autorizados', () => {
    expect(validarCorreo('alumno@duoc.cl').valido).toBeTrue();
    expect(validarCorreo('docente@profesor.duoc.cl').valido).toBeTrue();
    expect(validarCorreo('cliente@gmail.com').valido).toBeTrue();
    expect(validarCorreo('usuario@outlook.com').valido).toBeFalse();
  });

  it('valida longitud de contrasena entre 4 y 10 caracteres', () => {
    expect(validarPassword('123').valido).toBeFalse();
    expect(validarPassword('1234').valido).toBeTrue();
    expect(validarPassword('12345678901').valido).toBeFalse();
  });

  it('valida los campos obligatorios de un producto y precio 0 como FREE', () => {
    const res = validarProducto({
      codigo: 'TC001',
      nombre: 'Torta Cuadrada de Chocolate',
      precio: 0,
      stock: 10,
      stockCritico: 3,
      categoria: 'Tortas Cuadradas'
    });
    expect(res.valido).toBeTrue();
    expect(formatearCLP(0)).toBe('FREE');
  });

  it('aplica 50% de descuento a usuarios mayores de 50 anos', () => {
    const user = { correo: 'cliente@gmail.com', fechaNacimiento: '1965-05-10' };
    const items = [{ nombre: 'Torta', categoria: 'Tortas Cuadradas', precio: 50000, cantidad: 1 }];
    const res = calcularBeneficiosCompra(user, items, '', new Date('2026-12-02'));
    expect(res.descuento).toBe(25000);
    expect(res.total).toBe(25000);
  });

  it('aplica 10% de descuento con codigo FELICES50', () => {
    const user = { correo: 'cliente@gmail.com', fechaNacimiento: '1998-05-10', codigoPromo: 'FELICES50' };
    const items = [{ nombre: 'Torta', categoria: 'Tortas Circulares', precio: 40000, cantidad: 1 }];
    const res = calcularBeneficiosCompra(user, items, '', new Date('2026-12-02'));
    expect(res.descuento).toBe(4000);
    expect(res.total).toBe(36000);
  });

  it('otorga torta gratis en cumpleanos para estudiantes @duoc.cl', () => {
    const user = { correo: 'estudiante@duoc.cl', fechaNacimiento: '2001-12-02' };
    const items = [{ nombre: 'Torta Especial de Cumpleanos', categoria: 'Tortas Especiales', precio: 55000, cantidad: 1 }];
    const res = calcularBeneficiosCompra(user, items, '', new Date('2026-12-02'));
    expect(res.total).toBe(0);
  });
});
