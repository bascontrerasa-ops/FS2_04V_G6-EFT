// Base de datos simulada con persistencia en localStorage para Pasteleria Mil Sabores

export const CATEGORIAS_INICIALES = [
  { id: 1, nombre: 'Tortas Cuadradas', descripcion: 'Tortas de formato cuadrado personalizables para celebraciones.' },
  { id: 2, nombre: 'Tortas Circulares', descripcion: 'Clasicas tortas redondas de la reposteria tradicional.' },
  { id: 3, nombre: 'Postres Individuales', descripcion: 'Porciones individuales cremosas para disfrutar en cualquier momento.' },
  { id: 4, nombre: 'Productos Sin Azucar', descripcion: 'Alternativas endulzadas naturalmente sin azucar anadida.' },
  { id: 5, nombre: 'Pasteleria Tradicional', descripcion: 'Recetas clasicas chilenas y europeas horneadas cada dia.' },
  { id: 6, nombre: 'Productos Sin Gluten', descripcion: 'Elaboraciones libres de gluten manteniendo todo el sabor.' },
  { id: 7, nombre: 'Productos Vegana', descripcion: 'Reposteria 100% libre de ingredientes de origen animal.' },
  { id: 8, nombre: 'Tortas Especiales', descripcion: 'Disenos exclusivos para cumpleanos, bodas y eventos.' }
];

export const PRODUCTOS_INICIALES = [
  {
    codigo: 'TC001',
    categoriaId: 1,
    categoria: 'Tortas Cuadradas',
    nombre: 'Torta Cuadrada de Chocolate',
    descripcion: 'Deliciosa torta de chocolate con capas de ganache y un toque de avellanas. Personalizable con mensajes especiales.',
    origen: 'Receta fundada en 1974 con cacao ecuatoriano y avellanas tostadas del sur de Chile.',
    precio: 45000,
    precioAnterior: 50000,
    enOferta: true,
    stock: 15,
    stockCritico: 5,
    tipoTorta: 'Cuadrada',
    tamanos: ['10 personas', '20 personas', '30 personas'],
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'TC002',
    categoriaId: 1,
    categoria: 'Tortas Cuadradas',
    nombre: 'Torta Cuadrada de Frutas',
    descripcion: 'Una mezcla de frutas frescas y crema chantilly sobre un suave bizcocho de vainilla, ideal para celebraciones.',
    origen: 'Inspirada en las cosechas de verano del Valle Central chileno.',
    precio: 50000,
    precioAnterior: null,
    enOferta: false,
    stock: 12,
    stockCritico: 4,
    tipoTorta: 'Cuadrada',
    tamanos: ['10 personas', '20 personas', '30 personas'],
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'TT001',
    categoriaId: 2,
    categoria: 'Tortas Circulares',
    nombre: 'Torta Circular de Vainilla',
    descripcion: 'Bizcocho de vainilla clasico relleno con crema pastelera y cubierto con un glaseado dulce, perfecto para cualquier ocasion.',
    origen: 'Receta familiar original de los fundadores de Pasteleria Mil Sabores.',
    precio: 40000,
    precioAnterior: 44000,
    enOferta: true,
    stock: 18,
    stockCritico: 5,
    tipoTorta: 'Circular',
    tamanos: ['10 personas', '15 personas', '25 personas'],
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'TT002',
    categoriaId: 2,
    categoria: 'Tortas Circulares',
    nombre: 'Torta Circular de Manjar',
    descripcion: 'Torta tradicional chilena con manjar y nueces, un deleite para los amantes de los sabores dulces y clasicos.',
    origen: 'Homenaje a la reposteria criolla chilena y al Record Guinness de 1995.',
    precio: 42000,
    precioAnterior: null,
    enOferta: false,
    stock: 4,
    stockCritico: 5,
    tipoTorta: 'Circular',
    tamanos: ['10 personas', '15 personas', '25 personas'],
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PI001',
    categoriaId: 3,
    categoria: 'Postres Individuales',
    nombre: 'Mousse de Chocolate',
    descripcion: 'Postre individual cremoso y suave, hecho con chocolate de alta calidad, ideal para los amantes del chocolate.',
    origen: 'Tecnica francesa adaptada por nuestros maestros pasteleros.',
    precio: 5000,
    precioAnterior: null,
    enOferta: false,
    stock: 30,
    stockCritico: 8,
    tipoTorta: 'Individual',
    tamanos: ['Porcion individual'],
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PI002',
    categoriaId: 3,
    categoria: 'Postres Individuales',
    nombre: 'Tiramisu Clasico',
    descripcion: 'Un postre italiano individual con capas de cafe, mascarpone y cacao, perfecto para finalizar cualquier comida.',
    origen: 'Elaborado con queso mascarpone artesanal y cafe recien tostado.',
    precio: 5500,
    precioAnterior: 6500,
    enOferta: true,
    stock: 22,
    stockCritico: 6,
    tipoTorta: 'Individual',
    tamanos: ['Porcion individual'],
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PSA001',
    categoriaId: 4,
    categoria: 'Productos Sin Azucar',
    nombre: 'Torta Sin Azucar de Naranja',
    descripcion: 'Torta ligera y deliciosa, endulzada naturalmente, ideal para quienes buscan opciones mas saludables.',
    origen: 'Desarrollada junto a estudiantes de gastronomia de Duoc UC para reposteria saludable.',
    precio: 48000,
    precioAnterior: null,
    enOferta: false,
    stock: 9,
    stockCritico: 3,
    tipoTorta: 'Circular',
    tamanos: ['10 personas', '20 personas'],
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PSA002',
    categoriaId: 4,
    categoria: 'Productos Sin Azucar',
    nombre: 'Cheesecake Sin Azucar',
    descripcion: 'Suave y cremoso, este cheesecake es una opcion perfecta para disfrutar sin culpa.',
    origen: 'Base de galleta integral artesanal con frutos rojos de temporada.',
    precio: 47000,
    precioAnterior: 52000,
    enOferta: true,
    stock: 7,
    stockCritico: 3,
    tipoTorta: 'Circular',
    tamanos: ['10 personas', '15 personas'],
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PT001',
    categoriaId: 5,
    categoria: 'Pasteleria Tradicional',
    nombre: 'Empanada de Manzana',
    descripcion: 'Pasteleria tradicional rellena de manzanas especiadas, perfecta para un dulce desayuno o merienda.',
    origen: 'Receta tradicional de horno chileno con manzanas verdes y canela.',
    precio: 3000,
    precioAnterior: null,
    enOferta: false,
    stock: 40,
    stockCritico: 10,
    tipoTorta: 'Individual',
    tamanos: ['Unidad'],
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PT002',
    categoriaId: 5,
    categoria: 'Pasteleria Tradicional',
    nombre: 'Tarta de Santiago',
    descripcion: 'Tradicional tarta espanola hecha con almendras, azucar y huevos, una delicia para los amantes de los postres clasicos.',
    origen: 'Inspirada en la receta tradicional gallega con almendras tostadas.',
    precio: 6000,
    precioAnterior: null,
    enOferta: false,
    stock: 14,
    stockCritico: 5,
    tipoTorta: 'Circular',
    tamanos: ['Porcion', 'Entera'],
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PG001',
    categoriaId: 6,
    categoria: 'Productos Sin Gluten',
    nombre: 'Brownie Sin Gluten',
    descripcion: 'Rico y denso, este brownie es perfecto para quienes necesitan evitar el gluten sin sacrificar el sabor.',
    origen: 'Preparado con harina de almendras certificada libre de gluten.',
    precio: 4000,
    precioAnterior: null,
    enOferta: false,
    stock: 3,
    stockCritico: 5,
    tipoTorta: 'Individual',
    tamanos: ['Porcion individual'],
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PG002',
    categoriaId: 6,
    categoria: 'Productos Sin Gluten',
    nombre: 'Pan Sin Gluten',
    descripcion: 'Suave y esponjoso, ideal para sandwiches o para acompanar cualquier comida.',
    origen: 'Horneado diariamente en linea exclusiva sin contaminacion cruzada.',
    precio: 3500,
    precioAnterior: null,
    enOferta: false,
    stock: 20,
    stockCritico: 6,
    tipoTorta: 'Individual',
    tamanos: ['Molde 500g'],
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PV001',
    categoriaId: 7,
    categoria: 'Productos Vegana',
    nombre: 'Torta Vegana de Chocolate',
    descripcion: 'Torta de chocolate humeda y deliciosa, hecha sin productos de origen animal, perfecta para veganos.',
    origen: 'Elaborada con cacao organico, leche de avena y crema vegetal.',
    precio: 50000,
    precioAnterior: 55000,
    enOferta: true,
    stock: 10,
    stockCritico: 3,
    tipoTorta: 'Circular',
    tamanos: ['10 personas', '20 personas'],
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'PV002',
    categoriaId: 7,
    categoria: 'Productos Vegana',
    nombre: 'Galletas Veganas de Avena',
    descripcion: 'Crujientes y sabrosas, estas galletas son una excelente opcion para un snack saludable y vegano.',
    origen: 'Avena integral chilena endulzada con azucar rubia organica.',
    precio: 4500,
    precioAnterior: null,
    enOferta: false,
    stock: 25,
    stockCritico: 8,
    tipoTorta: 'Individual',
    tamanos: ['Caja 6 unidades'],
    personalizable: false,
    imagen: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'TE001',
    categoriaId: 8,
    categoria: 'Tortas Especiales',
    nombre: 'Torta Especial de Cumpleanos',
    descripcion: 'Disenada especialmente para celebraciones, personalizable con decoraciones y mensajes unicos.',
    origen: 'Nuestra torta insignia para celebrar junto a la familia y amigos.',
    precio: 55000,
    precioAnterior: null,
    enOferta: false,
    stock: 8,
    stockCritico: 3,
    tipoTorta: 'Circular',
    tamanos: ['15 personas', '25 personas', '40 personas'],
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=600&q=80'
  },
  {
    codigo: 'TE002',
    categoriaId: 8,
    categoria: 'Tortas Especiales',
    nombre: 'Torta Especial de Boda',
    descripcion: 'Elegante y deliciosa, esta torta esta disenada para ser el centro de atencion en cualquier boda.',
    origen: 'Diseno artesanal de multiples niveles creado a pedido por maestros pasteleros.',
    precio: 60000,
    precioAnterior: null,
    enOferta: false,
    stock: 2,
    stockCritico: 3,
    tipoTorta: 'Circular',
    tamanos: ['30 personas', '50 personas', '80 personas'],
    personalizable: true,
    imagen: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=600&q=80'
  }
];

export const USUARIOS_INICIALES = [
  {
    id: 1,
    run: '19011022K',
    nombre: 'Camila',
    apellidos: 'Rojas Fuentes',
    correo: 'admin@duoc.cl',
    password: 'admin123',
    fechaNacimiento: '1988-05-14',
    rol: 'Administrador',
    region: 'Región Metropolitana de Santiago',
    comuna: 'Santiago',
    direccion: 'Av. Libertador Bernardo OHiggins 1450',
    codigoPromo: ''
  },
  {
    id: 2,
    run: '165432109',
    nombre: 'Matias',
    apellidos: 'Gomez Vera',
    correo: 'vendedor@profesor.duoc.cl',
    password: 'venta123',
    fechaNacimiento: '1992-09-20',
    rol: 'Vendedor',
    region: 'Región Metropolitana de Santiago',
    comuna: 'Providencia',
    direccion: 'Av. Providencia 2210',
    codigoPromo: ''
  },
  {
    id: 3,
    run: '112223339',
    nombre: 'Elena',
    apellidos: 'Silva Morales',
    correo: 'cliente@gmail.com',
    password: 'cli123',
    fechaNacimiento: '1968-12-02',
    rol: 'Cliente',
    region: 'Región Metropolitana de Santiago',
    comuna: 'Quinta Normal',
    direccion: 'Av. San Pablo 4120',
    codigoPromo: 'FELICES50'
  },
  {
    id: 4,
    run: '204567891',
    nombre: 'Lucas',
    apellidos: 'Paredes Soto',
    correo: 'estudiante@duoc.cl',
    password: 'duoc123',
    fechaNacimiento: '2001-12-02',
    rol: 'Cliente',
    region: 'Región Metropolitana de Santiago',
    comuna: 'Cerrillos',
    direccion: 'Los Crisantemos 603',
    codigoPromo: ''
  }
];

export const BLOGS_INICIALES = [
  {
    id: 1,
    titulo: '1995: El dia en que ayudamos a crear la torta mas grande del mundo',
    fecha: '2026-11-15',
    autor: 'Equipo Historico Mil Sabores',
    imagen: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=80',
    resumen: 'Recordamos la hazana de 1995 que nos llevo al Record Guinness y consolidó nuestros 50 anos en la reposteria chilena.',
    contenido: [
      'En 1995, Pasteleria Mil Sabores participo activamente junto a decenas de maestros pasteleros en la elaboracion de la torta mas grande del mundo, logrando un hito inscrito en el libro de los Records Guinness.',
      'Mas alla de las toneladas de bizcocho, manjar y crema, aquella jornada demostro que la reposteria chilena tiene oficio, trabajo en equipo y una profunda conexion con la comunidad.',
      'Hoy, al celebrar nuestro 50 aniversario, renovamos nuestra tienda online manteniendo intacta la receta original que enamoro a generaciones.'
    ]
  },
  {
    id: 2,
    titulo: 'Secretos de estudiantes de Gastronomia Duoc UC para bizcochos perfectos',
    fecha: '2026-11-22',
    autor: 'Estudiantes de Gastronomia Duoc UC',
    imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    resumen: 'Consejos practicos de temperatura, tamizado y rellenos naturales compartidos por los futuros talentos de la cocina chilena.',
    contenido: [
      'Cada compra en Pasteleria Mil Sabores apoya programas de practica y talleres para estudiantes de gastronomia de Duoc UC.',
      'Para lograr un bizcocho aireado sin perder humedad, los estudiantes recomiendan utilizar huevos a temperatura ambiente, tamizar la harina dos veces y respetar los tiempos de reposo antes de cortar las capas.',
      'Ademas, en nuestra linea Sin Azucar y Vegana aplicamos tecnicas modernas de emulsion que permiten disfrutar postres igual de cremosos y balanceados.'
    ]
  },
  {
    id: 3,
    titulo: 'Guia para elegir el tamano y mensaje ideal para tu torta personalizada',
    fecha: '2026-11-28',
    autor: 'Taller de Decoracion Mil Sabores',
    imagen: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
    resumen: 'Aprende a calcular las porciones segun tus invitados y descubre ideas creativas para personalizar tus tortas cuadradas y circulares.',
    contenido: [
      'Elegir entre una torta cuadrada o circular depende tanto del estilo de la celebracion como de la facilidad de porcionado.',
      'Las tortas cuadradas rinden mejor para eventos grandes y permiten dedicatorias mas extensas sobre el ganache o la crema chantilly.',
      'Recuerda que puedes indicar tu fecha preferida de entrega en el checkout y agregar tu mensaje personalizado directamente en la ficha de cada producto.'
    ]
  }
];

export const ORDENES_INICIALES = [
  {
    id: 'ORDER2026001',
    fecha: '2026-11-29',
    clienteNombre: 'Elena Silva Morales',
    clienteCorreo: 'cliente@gmail.com',
    direccion: 'Av. San Pablo 4120, Quinta Normal, Región Metropolitana de Santiago',
    fechaEntrega: '2026-12-04',
    indicaciones: 'Entregar en conserjeria',
    estado: 'En Camino',
    subtotal: 50000,
    descuento: 25000,
    total: 25000,
    items: [
      { codigo: 'TC001', nombre: 'Torta Cuadrada de Chocolate', precio: 45000, cantidad: 1, mensaje: 'Feliz cumpleanos!' },
      { codigo: 'PI001', nombre: 'Mousse de Chocolate', precio: 5000, cantidad: 1, mensaje: '' }
    ]
  }
];

const KEYS = {
  PRODUCTOS: 'pms_productos',
  CATEGORIAS: 'pms_categorias',
  USUARIOS: 'pms_usuarios',
  ORDENES: 'pms_ordenes',
  MENSAJES: 'pms_mensajes'
};

function loadOrInit(key, defaultData) {
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(defaultData));
    return [...defaultData];
  }
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.setItem(key, JSON.stringify(defaultData));
    return [...defaultData];
  }
}

export const db = {
  // CRUD Productos
  getProductos: () => loadOrInit(KEYS.PRODUCTOS, PRODUCTOS_INICIALES),
  getProductoByCodigo: (codigo) => db.getProductos().find((p) => p.codigo === codigo) || null,
  saveProducto: (producto) => {
    const list = db.getProductos();
    const idx = list.findIndex((p) => p.codigo === producto.codigo);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...producto };
    } else {
      list.push(producto);
    }
    localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(list));
    return producto;
  },
  deleteProducto: (codigo) => {
    const list = db.getProductos().filter((p) => p.codigo !== codigo);
    localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(list));
    return list;
  },

  // CRUD Categorias
  getCategorias: () => loadOrInit(KEYS.CATEGORIAS, CATEGORIAS_INICIALES),
  saveCategoria: (cat) => {
    const list = db.getCategorias();
    if (cat.id) {
      const idx = list.findIndex((c) => c.id === cat.id);
      if (idx >= 0) list[idx] = cat;
    } else {
      const nextId = list.reduce((max, c) => Math.max(max, c.id), 0) + 1;
      cat = { ...cat, id: nextId };
      list.push(cat);
    }
    localStorage.setItem(KEYS.CATEGORIAS, JSON.stringify(list));
    return cat;
  },
  deleteCategoria: (id) => {
    const list = db.getCategorias().filter((c) => c.id !== id);
    localStorage.setItem(KEYS.CATEGORIAS, JSON.stringify(list));
    return list;
  },

  // CRUD Usuarios
  getUsuarios: () => loadOrInit(KEYS.USUARIOS, USUARIOS_INICIALES),
  saveUsuario: (user) => {
    const list = db.getUsuarios();
    if (user.id) {
      const idx = list.findIndex((u) => u.id === user.id);
      if (idx >= 0) list[idx] = { ...list[idx], ...user };
    } else {
      const nextId = list.reduce((max, u) => Math.max(max, u.id), 0) + 1;
      user = { ...user, id: nextId };
      list.push(user);
    }
    localStorage.setItem(KEYS.USUARIOS, JSON.stringify(list));
    return user;
  },
  deleteUsuario: (id) => {
    const list = db.getUsuarios().filter((u) => u.id !== id);
    localStorage.setItem(KEYS.USUARIOS, JSON.stringify(list));
    return list;
  },

  // CRUD Ordenes / Boletas
  getOrdenes: () => loadOrInit(KEYS.ORDENES, ORDENES_INICIALES),
  createOrden: (orden) => {
    const list = db.getOrdenes();
    const nueva = {
      ...orden,
      id: orden.id || `ORDER${Date.now().toString().slice(-7)}`,
      fecha: new Date().toISOString().slice(0, 10),
      estado: orden.estado || 'En Preparación'
    };
    list.unshift(nueva);
    localStorage.setItem(KEYS.ORDENES, JSON.stringify(list));
    // Descontar stock en inventario local
    const prods = db.getProductos();
    nueva.items.forEach((item) => {
      const prod = prods.find((p) => p.codigo === item.codigo);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.cantidad);
      }
    });
    localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(prods));
    return nueva;
  },
  updateOrdenEstado: (id, estado) => {
    const list = db.getOrdenes().map((o) => (o.id === id ? { ...o, estado } : o));
    localStorage.setItem(KEYS.ORDENES, JSON.stringify(list));
    return list;
  },

  // Mensajes de contacto
  saveMensajeContacto: (msg) => {
    const list = loadOrInit(KEYS.MENSAJES, []);
    list.unshift({ ...msg, id: Date.now(), fecha: new Date().toISOString() });
    localStorage.setItem(KEYS.MENSAJES, JSON.stringify(list));
  }
};
