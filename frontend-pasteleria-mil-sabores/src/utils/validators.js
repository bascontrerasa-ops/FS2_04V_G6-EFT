// Utilidades de validacion de formularios y reglas de negocio de Pasteleria Mil Sabores

const DOMINIOS_PERMITIDOS = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com'];

export function validarRun(runRaw) {
  if (!runRaw || typeof runRaw !== 'string') {
    return { valido: false, mensaje: 'El RUN es requerido.' };
  }
  const limpio = runRaw.trim().toUpperCase();
  if (!/^[0-9]{6,8}[0-9K]$/.test(limpio) || limpio.length < 7 || limpio.length > 9) {
    return {
      valido: false,
      mensaje: 'Ingrese el RUN sin puntos ni guion, entre 7 y 9 caracteres (Ej: 19011022K).'
    };
  }
  const cuerpo = limpio.slice(0, -1);
  const dvIngresado = limpio.slice(-1);

  let suma = 0;
  let multiplo = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo[i], 10) * multiplo;
    multiplo = multiplo === 7 ? 2 : multiplo + 1;
  }
  const resto = 11 - (suma % 11);
  const dvEsperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto);

  if (dvIngresado !== dvEsperado) {
    return { valido: false, mensaje: 'El digito verificador del RUN no es valido.' };
  }
  return { valido: true, mensaje: '' };
}

export function validarCorreo(correoRaw) {
  if (!correoRaw || !correoRaw.trim()) {
    return { valido: false, mensaje: 'El correo electronico es requerido.' };
  }
  const correo = correoRaw.trim().toLowerCase();
  if (correo.length > 100) {
    return { valido: false, mensaje: 'El correo no puede superar los 100 caracteres.' };
  }
  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  if (!formatoValido) {
    return { valido: false, mensaje: 'Formato de correo electronico invalido.' };
  }
  const dominioValido = DOMINIOS_PERMITIDOS.some((dom) => correo.endsWith(dom));
  if (!dominioValido) {
    return {
      valido: false,
      mensaje: 'Solo se permiten correos con @duoc.cl, @profesor.duoc.cl o @gmail.com.'
    };
  }
  return { valido: true, mensaje: '' };
}

export function validarPassword(password) {
  if (!password) {
    return { valido: false, mensaje: 'La contrasena es requerida.' };
  }
  if (password.length < 4 || password.length > 10) {
    return { valido: false, mensaje: 'La contrasena debe tener entre 4 y 10 caracteres.' };
  }
  return { valido: true, mensaje: '' };
}

export function validarProducto(prod) {
  const errores = {};
  if (!prod.codigo || prod.codigo.trim().length < 3) {
    errores.codigo = 'El codigo de producto es requerido y debe tener al menos 3 caracteres.';
  }
  if (!prod.nombre || !prod.nombre.trim()) {
    errores.nombre = 'El nombre del producto es requerido.';
  } else if (prod.nombre.trim().length > 100) {
    errores.nombre = 'El nombre no puede superar los 100 caracteres.';
  }
  if (prod.descripcion && prod.descripcion.length > 500) {
    errores.descripcion = 'La descripcion no puede superar los 500 caracteres.';
  }
  const precioNum = Number(prod.precio);
  if (prod.precio === '' || prod.precio === null || Number.isNaN(precioNum) || precioNum < 0) {
    errores.precio = 'El precio es requerido y debe ser mayor o igual a 0 (0 = FREE).';
  }
  const stockNum = Number(prod.stock);
  if (prod.stock === '' || prod.stock === null || !Number.isInteger(stockNum) || stockNum < 0) {
    errores.stock = 'El stock es requerido y debe ser un numero entero mayor o igual a 0.';
  }
  if (prod.stockCritico !== '' && prod.stockCritico !== null && prod.stockCritico !== undefined) {
    const critNum = Number(prod.stockCritico);
    if (!Number.isInteger(critNum) || critNum < 0) {
      errores.stockCritico = 'El stock critico debe ser un numero entero mayor o igual a 0.';
    }
  }
  if (!prod.categoria) {
    errores.categoria = 'Debe seleccionar una categoria.';
  }
  return { valido: Object.keys(errores).length === 0, errores };
}

export function validarContacto({ nombre, correo, comentario }) {
  const errores = {};
  if (!nombre || !nombre.trim()) {
    errores.nombre = 'El nombre es requerido.';
  } else if (nombre.trim().length > 100) {
    errores.nombre = 'El nombre no puede superar los 100 caracteres.';
  }
  const resCorreo = validarCorreo(correo);
  if (!resCorreo.valido) {
    errores.correo = resCorreo.mensaje;
  }
  if (!comentario || !comentario.trim()) {
    errores.comentario = 'El comentario es requerido.';
  } else if (comentario.trim().length > 500) {
    errores.comentario = 'El comentario no puede superar los 500 caracteres.';
  }
  return { valido: Object.keys(errores).length === 0, errores };
}

export function calcularEdad(fechaNacimientoStr, fechaRef = new Date()) {
  if (!fechaNacimientoStr) return null;
  const nac = new Date(fechaNacimientoStr + 'T00:00:00');
  if (Number.isNaN(nac.getTime())) return null;
  let edad = fechaRef.getFullYear() - nac.getFullYear();
  const mesDiff = fechaRef.getMonth() - nac.getMonth();
  if (mesDiff < 0 || (mesDiff === 0 && fechaRef.getDate() < nac.getDate())) {
    edad--;
  }
  return edad;
}

export function esCumpleanosHoy(fechaNacimientoStr, fechaRef = new Date()) {
  if (!fechaNacimientoStr) return false;
  const partes = fechaNacimientoStr.split('-');
  if (partes.length !== 3) return false;
  const mes = parseInt(partes[1], 10);
  const dia = parseInt(partes[2], 10);
  return mes === fechaRef.getMonth() + 1 && dia === fechaRef.getDate();
}

export function calcularBeneficiosCompra(usuario, items, codigoCupon = '', fechaRef = new Date()) {
  const subtotal = items.reduce((acc, it) => acc + Number(it.precio) * Number(it.cantidad), 0);
  let descuentoTotal = 0;
  const detalles = [];

  // Regla 1: Estudiantes Duoc UC (@duoc.cl) reciben torta gratis en su cumpleanos
  if (usuario && usuario.correo && usuario.correo.toLowerCase().endsWith('@duoc.cl') && esCumpleanosHoy(usuario.fechaNacimiento, fechaRef)) {
    const tortas = items.filter((it) => it.categoria && it.categoria.toLowerCase().includes('torta'));
    if (tortas.length > 0) {
      const tortaGratis = tortas.reduce((max, t) => (t.precio > max.precio ? t : max), tortas[0]);
      descuentoTotal += Number(tortaGratis.precio);
      detalles.push(`Cumpleanos Estudiante Duoc UC: ${tortaGratis.nombre} gratis (-$${Number(tortaGratis.precio).toLocaleString('es-CL')})`);
    }
  }

  const baseRestante = Math.max(0, subtotal - descuentoTotal);

  // Regla 2: Mayores de 50 anos reciben 50% de descuento en todos los productos
  const edad = usuario ? calcularEdad(usuario.fechaNacimiento, fechaRef) : null;
  if (edad !== null && edad >= 50) {
    const dcto50 = Math.round(baseRestante * 0.5);
    descuentoTotal += dcto50;
    detalles.push(`Descuento 50% por ser mayor de 50 anos (-$${dcto50.toLocaleString('es-CL')})`);
  } else {
    // Regla 3: Codigo FELICES50 otorga 10% de descuento de por vida
    const codigoActivo = (codigoCupon || '').trim().toUpperCase() === 'FELICES50' ||
      (usuario && (usuario.codigoPromo || '').trim().toUpperCase() === 'FELICES50');
    if (codigoActivo) {
      const dcto10 = Math.round(baseRestante * 0.1);
      descuentoTotal += dcto10;
      detalles.push(`Codigo FELICES50: 10% de descuento (-$${dcto10.toLocaleString('es-CL')})`);
    }
  }

  return {
    subtotal,
    descuento: Math.min(subtotal, descuentoTotal),
    total: Math.max(0, subtotal - descuentoTotal),
    detalles
  };
}

export function formatearCLP(valor) {
  const num = Number(valor) || 0;
  if (num === 0) return 'FREE';
  return '$' + num.toLocaleString('es-CL') + ' CLP';
}
