/**
 * App.jsx — Root Application Component
 * Defines all routes and wraps the app with Auth context.
 * Order modal state is managed here and passed to Navbar and FloatingCTA.
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import OrderModal from './components/OrderModal';
import ProtectedRoute from './components/ProtectedRoute';

// Public pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import Reservation from './pages/Reservation';

// Admin pages
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';

// Auth context
import { AuthProvider } from './context/AuthContext';

export default function App() {
  // Controls visibility of the Order Online modal
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const openOrderModal = () => setIsOrderModalOpen(true);
  const closeOrderModal = () => setIsOrderModalOpen(false);

  return (
    <AuthProvider>
      <Router>
        {/* ── App Shell ─────────────────────────────────── */}
        <div className="min-h-screen flex flex-col">

          {/* Sticky Navbar (not shown on admin pages) */}
          <Routes>
            <Route path="/admin/*" element={null} />
            <Route
              path="*"
              element={<Navbar onOrderClick={openOrderModal} />}
            />
          </Routes>

          {/* ── Main Content ──────────────────────────────── */}
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home onOrderClick={openOrderModal} />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/reservation" element={<Reservation />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>

          {/* Footer (not shown on admin pages) */}
          <Routes>
            <Route path="/admin/*" element={null} />
            <Route path="*" element={<Footer />} />
          </Routes>

          {/* Mobile Floating CTA (hidden on admin pages) */}
          <Routes>
            <Route path="/admin/*" element={null} />
            <Route path="*" element={<FloatingCTA onOrderClick={openOrderModal} />} />
          </Routes>

          {/* Order Online Modal (global) */}
          <OrderModal isOpen={isOrderModalOpen} onClose={closeOrderModal} />
        </div>
      </Router>
    </AuthProvider>
  );
}
