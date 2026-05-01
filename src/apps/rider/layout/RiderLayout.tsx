import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Power, Map, History, CreditCard, User, Bell } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../../lib/store';

const RiderLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const { user, isDarkMode, toggleDarkMode } = useAuthStore();
  const [isOnline, setIsOnline] = useState(true);

  return (
    <div className={`min-h-screen bg-navy-dark text-white selection:bg-primary/30 overflow-x-hidden max-w-md mx-auto shadow-2xl relative`}>
      {/* Header */}
      <header className="h-20 px-6 flex items-center justify-between bg-navy border-b border-border-subtle sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
            {user?.name.charAt(0)}
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight">{user?.name}</h1>
            <p className="text-[10px] text-text-light font-bold flex items-center">
               <span className={`w-1.5 h-1.5 rounded-full mr-1.5 animate-pulse ${isOnline ? 'bg-success' : 'bg-danger'}`}></span>
               {isOnline ? 'ONLINE' : 'OFFLINE'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOnline(!isOnline)}
            className={`w-12 h-6 rounded-full relative transition-colors ${isOnline ? 'bg-success/20 ring-1 ring-success/50' : 'bg-navy-dark ring-1 ring-border-subtle'}`}
          >
            <motion.div
              animate={{ x: isOnline ? 26 : 2 }}
              className={`absolute top-1 left-0 w-4 h-4 rounded-full shadow-md ${isOnline ? 'bg-success' : 'bg-text-light'}`}
            />
          </motion.button>
          <button className="p-2 text-text-light relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full blur-[2px] animate-pulse"></span>
          </button>
        </div>
      </header>

      {/* Main Area */}
      <main className="flex-1 pb-24 px-4 py-6">
        {children}
      </main>

      {/* Rider Bottom Nav */}
      <nav className="h-20 bg-navy border-t border-border-subtle fixed bottom-0 left-0 right-0 max-w-md mx-auto flex items-center justify-around px-4 z-50">
         <NavItem icon={<Map className="w-6 h-6" />} label="Jobs" path="/rider" active={location.pathname === '/rider'} />
         <NavItem icon={<History className="w-6 h-6" />} label="History" path="/rider/history" active={location.pathname === '/rider/history'} />
         <NavItem icon={<CreditCard className="w-6 h-6" />} label="Wallet" path="/rider/wallet" active={location.pathname === '/rider/wallet'} />
         <NavItem icon={<User className="w-6 h-6" />} label="Settings" path="/rider/settings" active={location.pathname === '/rider/settings'} />
      </nav>
    </div>
  );
};

const NavItem = ({ icon, label, path, active }: any) => (
  <Link to={path} className={`flex flex-col items-center justify-center space-y-1 w-full ${active ? 'text-primary' : 'text-text-light'}`}>
    <div className={`${active ? 'scale-110' : ''} transition-transform`}>{icon}</div>
    <span className="text-[10px] font-bold">{label}</span>
  </Link>
);

export default RiderLayout;
