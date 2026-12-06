# Frontend - Pasteleria Mil Sabores (DSY1104 Desarrollo Fullstack II)

Aplicacion web e-commerce y panel administrativo desarrollado en **React 18**, **Bootstrap 5** y **Vite** para el caso **Forma C: Pasteleria Mil Sabores**.

## Requisitos previos
- Node.js 18 o superior
- npm 9 o superior

## Instalacion y ejecucion
```bash
npm install
cp .env.example .env
npm run dev
```
La aplicacion quedara disponible en `http://localhost:5173`. Si el backend Spring Boot esta activo en `http://localhost:8080`, consumira la API REST `/api/v1`; de lo contrario funcionara automaticamente con persistencia en `localStorage`.

## Ejecucion de pruebas unitarias (Jasmine + Karma)
```bash
npm test
```

## Cuentas de prueba (modo demo / data inicial)
- **Administrador**: `admin@duoc.cl` / `admin123`
- **Vendedor**: `vendedor@profesor.duoc.cl` / `venta123`
- **Cliente (+50 anos + FELICES50)**: `cliente@gmail.com` / `cli123`
- **Cliente Estudiante Duoc UC**: `estudiante@duoc.cl` / `duoc123`
