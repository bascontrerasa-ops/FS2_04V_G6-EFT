import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ProtectedRoute } from './components/layout/ProtectedRoute';

import { HomePage } from './pages/store/HomePage';
import { ProductosPage } from './pages/store/ProductosPage';
import { ProductoDetallePage } from './pages/store/ProductoDetallePage';
import { CategoriasPage } from './pages/store/CategoriasPage';
import { OfertasPage } from './pages/store/OfertasPage';
import { CarritoPage } from './pages/store/CarritoPage';
import { CheckoutPage } from './pages/store/CheckoutPage';
import { CompraExitosaPage } from './pages/store/CompraExitosaPage';
import { CompraErrorPage } from './pages/store/CompraErrorPage';
import { NosotrosPage } from './pages/store/NosotrosPage';
import { BlogsPage } from './pages/store/BlogsPage';
import { BlogDetallePage } from './pages/store/BlogDetallePage';
import { ContactoPage } from './pages/store/ContactoPage';
import { LoginPage } from './pages/store/LoginPage';
import { RegistroPage } from './pages/store/RegistroPage';
import { PerfilPage } from './pages/store/PerfilPage';

import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminProductosPage } from './pages/admin/AdminProductosPage';
import { AdminCategoriasPage } from './pages/admin/AdminCategoriasPage';
import { AdminUsuariosPage } from './pages/admin/AdminUsuariosPage';
import { AdminOrdenesPage } from './pages/admin/AdminOrdenesPage';
import { AdminReportesPage } from './pages/admin/AdminReportesPage';
import { AdminPerfilPage } from './pages/admin/AdminPerfilPage';

function AppShell() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <div className="d-flex flex-column min-vh-100">
      {!isAdminRoute && <Navbar />}
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/productos" element={<ProductosPage />} />
          <Route path="/productos/:codigo" element={<ProductoDetallePage />} />
          <Route path="/categorias" element={<CategoriasPage />} />
          <Route path="/ofertas" element={<OfertasPage />} />
          <Route path="/carrito" element={<CarritoPage />} />
          <Route path="/comprar" element={<CheckoutPage />} />
          <Route path="/compra-exitosa" element={<CompraExitosaPage />} />
          <Route path="/compra-error" element={<CompraErrorPage />} />
          <Route path="/nosotros" element={<NosotrosPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:id" element={<BlogDetallePage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegistroPage />} />
          <Route path="/perfil" element={<ProtectedRoute><PerfilPage /></ProtectedRoute>} />

          <Route path="/admin" element={<ProtectedRoute allowedRoles={['Administrador']}><AdminDashboardPage /></ProtectedRoute>} />
          <Route path="/admin/productos" element={<ProtectedRoute allowedRoles={['Administrador', 'Vendedor']}><AdminProductosPage /></ProtectedRoute>} />
          <Route path="/admin/ordenes" element={<ProtectedRoute allowedRoles={['Administrador', 'Vendedor']}><AdminOrdenesPage /></ProtectedRoute>} />
          <Route path="/admin/categorias" element={<ProtectedRoute allowedRoles={['Administrador']}><AdminCategoriasPage /></ProtectedRoute>} />
          <Route path="/admin/usuarios" element={<ProtectedRoute allowedRoles={['Administrador']}><AdminUsuariosPage /></ProtectedRoute>} />
          <Route path="/admin/reportes" element={<ProtectedRoute allowedRoles={['Administrador']}><AdminReportesPage /></ProtectedRoute>} />
          <Route path="/admin/perfil" element={<ProtectedRoute allowedRoles={['Administrador']}><AdminPerfilPage /></ProtectedRoute>} />
        </Routes>
      </div>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
