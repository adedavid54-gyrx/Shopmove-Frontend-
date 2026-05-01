/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useAuthStore } from './lib/store';
import { SplashScreen } from './components/shared/SplashScreen';

// App sections (to be created)
const AdminApp = React.lazy(() => import('./apps/admin/AdminDashboard'));
const CustomerApp = React.lazy(() => import('./apps/customer/CustomerApp'));
const RiderApp = React.lazy(() => import('./apps/rider/RiderApp'));
const BusinessApp = React.lazy(() => import('./apps/business/BusinessApp'));
const Login = React.lazy(() => import('./apps/auth/Login'));
const Register = React.lazy(() => import('./apps/auth/Register'));

const AnimatedRoutes = () => {
  const location = useLocation();
  const { user } = useAuthStore();

  return (
      <AnimatePresence mode="wait">
        <motion.div 
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Routes location={location}>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Role Protected Routes */}
          <Route 
            path="/admin/*" 
            element={user?.role === 'admin' ? <AdminApp /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/customer/*" 
            element={user?.role === 'customer' ? <CustomerApp /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/rider/*" 
            element={user?.role === 'rider' ? <RiderApp /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/business/*" 
            element={user?.role === 'business' ? <BusinessApp /> : <Navigate to="/login" />} 
          />

          {/* Fallback */}
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const { isDarkMode } = useAuthStore();

  useEffect(() => {
    document.documentElement.classList.add('dark');
    // Ensure background matches dark theme immediately
    document.body.style.backgroundColor = '#0F172A';
  }, []);

  return (
    <div className="min-h-screen bg-navy-dark text-white selection:bg-primary/30">
      <AnimatePresence>
        {showSplash && (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {!showSplash && (
        <Router>
          <React.Suspense fallback={<LoadingFallback />}>
            <AnimatedRoutes />
          </React.Suspense>
        </Router>
      )}

      <ToastContainer 
        position="top-right" 
        theme="dark" 
        aria-label="Notifications"
        autoClose={3000}
        hideProgressBar={false}
      />
    </div>
  );
}

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen bg-bg-light">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
    />
  </div>
);

