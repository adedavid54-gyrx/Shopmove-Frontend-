import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  ShoppingBag, 
  Truck, 
  Settings, 
  Bell, 
  Search, 
  Moon, 
  Sun,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu
} from 'lucide-react';
import { useAuthStore } from '../../../lib/store';
import { Link, useLocation } from 'react-router-dom';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, toggleDarkMode, isDarkMode } = useAuthStore();
  const location = useLocation();

  const menuItems = [
    { icon: <BarChart3 className="w-5 h-5" />, label: 'Dashboard', path: '/admin' },
    { icon: <ShoppingBag className="w-5 h-5" />, label: 'Orders', path: '/admin/orders' },
    { icon: <Users className="w-5 h-5" />, label: 'Users', path: '/admin/users' },
    { icon: <Truck className="w-5 h-5" />, label: 'Riders', path: '/admin/riders' },
    { icon: <Settings className="w-5 h-5" />, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-navy-dark text-white transition-colors duration-300">
      {/* Sidebar (Desktop) */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="bg-navy border-r border-border-subtle flex-col z-50 hidden lg:flex"
      >
        <div className="p-6 flex items-center justify-between">
          <AnimatePresence mode="wait">
            {isSidebarOpen ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center space-x-3"
              >
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">S</div>
                <span className="text-xl font-bold tracking-tight">Shopmove</span>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex justify-center"
              >
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">S</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-4 space-y-2 py-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 p-3 rounded-xl transition-all group ${
                location.pathname === item.path 
                  ? 'bg-primary text-white shadow-lg' 
                  : 'hover:bg-primary/10 text-text-light'
              }`}
            >
              <div className="flex-shrink-0">{item.icon}</div>
              <AnimatePresence>
                {isSidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border-subtle">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-primary/10 transition-colors"
          >
            {isSidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
          
          <button
            onClick={logout}
            className="w-full flex items-center space-x-3 p-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all mt-2"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] lg:hidden backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-navy z-[70] lg:hidden flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-border-subtle flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">S</div>
                  <span className="text-xl font-bold tracking-tight text-white">Shopmove</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white">
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex-1 px-4 space-y-2 py-6">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-4 p-4 rounded-2xl transition-all ${
                      location.pathname === item.path 
                        ? 'bg-primary text-white shadow-lg' 
                        : 'hover:bg-primary/10 text-text-light'
                    }`}
                  >
                    <div className="text-white">{item.icon}</div>
                    <span className="font-bold text-lg">{item.label}</span>
                  </Link>
                ))}
              </nav>
              <div className="p-6 border-t border-border-subtle">
                <button
                  onClick={logout}
                  className="w-full flex items-center space-x-4 p-4 text-red-500 bg-red-500/10 rounded-2xl font-bold"
                >
                  <LogOut className="w-6 h-6" />
                  <span>Logout</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-navy border-b border-border-subtle flex items-center justify-between px-4 lg:px-8 z-40">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 lg:hidden border border-border-subtle rounded-xl"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden lg:flex items-center bg-navy-dark border border-border-subtle rounded-xl px-4 py-2 w-96">
              <Search className="w-5 h-5 text-text-light mr-3" />
              <input 
                type="text" 
                placeholder="Search orders, users..." 
                className="bg-transparent border-none outline-none w-full text-sm placeholder:text-text-light text-white"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 lg:space-x-4">
            <button className="p-2 rounded-xl border border-border-subtle hover:bg-primary/10 transition-colors relative">
              <Bell className="w-5 h-5 text-text-light" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full blur-[1px]"></span>
            </button>
            <div className="h-8 w-px bg-border-subtle mx-1 hidden sm:block"></div>
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold truncate max-w-[100px] text-white underline underline-offset-4 decoration-primary">{user?.name}</p>
                <p className="text-[10px] text-text-light uppercase tracking-widest">{user?.role}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary/20">
                {user?.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
