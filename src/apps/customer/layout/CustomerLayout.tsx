import React from 'react';
import { motion } from 'framer-motion';
import { Home, History, Wallet, User, Bell, PlusCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../../lib/store';

const TabItem = ({ icon, label, path, active }: any) => (
  <Link 
    to={path}
    className={`flex flex-col items-center justify-center space-y-1 w-full ${
      active ? 'text-primary' : 'text-text-light hover:text-text-medium'
    }`}
  >
    <div className={`relative ${active ? 'scale-110' : ''} transition-transform`}>
      {icon}
      {active && (
        <motion.div
          layoutId="tabIndicator"
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
        />
      )}
    </div>
    <span className="text-[10px] font-medium">{label}</span>
  </Link>
);

const CustomerLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const { user, isDarkMode, toggleDarkMode } = useAuthStore();

  return (
    <div className="min-h-screen bg-navy-dark text-white flex flex-col max-w-md mx-auto relative shadow-2xl">
      {/* Header */}
      <header className="h-16 px-6 flex items-center justify-between bg-navy border-b border-border-subtle sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary/20">
            {user?.name.charAt(0)}
          </div>
          <span className="font-bold text-xl tracking-tight">Shopmove</span>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 text-text-light relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full blur-[1px]"></span>
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pb-24 overflow-x-hidden">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="h-20 bg-navy border-t border-border-subtle fixed bottom-0 left-0 right-0 max-w-md mx-auto flex items-center justify-around px-4 z-50">
        <TabItem 
          icon={<Home className="w-6 h-6" />} 
          label="Home" 
          path="/customer" 
          active={location.pathname === '/customer'} 
        />
        <TabItem 
          icon={<History className="w-6 h-6" />} 
          label="Activity" 
          path="/customer/activity" 
          active={location.pathname === '/customer/activity'} 
        />
        <div className="relative -top-8 px-2">
           <Link to="/customer/new-order">
             <motion.div
               initial={{ y: 0 }}
               animate={{ y: [0, -4, 0] }}
               transition={{ repeat: Infinity, duration: 2 }}
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.9 }}
               className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/40 text-white border-4 border-navy-dark"
             >
               <PlusCircle className="w-9 h-9" />
             </motion.div>
           </Link>
        </div>
        <TabItem 
          icon={<Wallet className="w-6 h-6" />} 
          label="Wallet" 
          path="/customer/wallet" 
          active={location.pathname === '/customer/wallet'} 
        />
        <TabItem 
          icon={<User className="w-6 h-6" />} 
          label="Profile" 
          path="/customer/profile" 
          active={location.pathname === '/customer/profile'} 
        />
      </nav>
    </div>
  );
};

export default CustomerLayout;
