import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Package, 
  History, 
  User, 
  Settings,
  Bell,
  Search,
  LogOut,
  Sun,
  Moon,
  Menu,
  ChevronLeft
} from 'lucide-react';
import { useAuthStore } from '../../../lib/store';
import { Link, useLocation } from 'react-router-dom';

const BusinessLayout = ({ children }: { children: React.ReactNode }) => {
  const { user, logout, isDarkMode, toggleDarkMode } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const menuItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', path: '/business' },
    { icon: <PlusCircle className="w-5 h-5" />, label: 'New Order', path: '/business/new' },
    { icon: <Package className="w-5 h-5" />, label: 'Active', path: '/business/active' },
    { icon: <History className="w-5 h-5" />, label: 'History', path: '/business/history' },
  ];

  return (
    <div className="flex h-screen bg-navy-dark text-white overflow-hidden">
      {/* Sidebar (Desktop) */}
      <aside className="w-72 bg-navy border-r border-border-subtle flex-col hidden lg:flex">
        <div className="p-8">
           <div className="flex items-center space-x-3 mb-10">
              <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center font-bold text-white shadow-xl shadow-primary/30 text-xl tracking-tighter">S</div>
              <span className="text-2xl font-bold tracking-tight">Shopmove</span>
           </div>

           <nav className="space-y-2">
             {menuItems.map((item) => (
               <Link
                 key={item.path}
                 to={item.path}
                 className={`flex items-center space-x-4 p-4 rounded-2xl transition-all group ${
                   location.pathname === item.path 
                     ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                     : 'hover:bg-primary/10 text-text-medium hover:text-white'
                 }`}
               >
                 {item.icon}
                 <span className="font-bold">{item.label}</span>
               </Link>
             ))}
           </nav>
        </div>

        <div className="mt-auto p-6 space-y-4">
           <div className="bg-primary/10 p-5 rounded-3xl border border-primary/20">
              <p className="text-[10px] font-bold text-primary mb-1 uppercase tracking-widest">BUSINESS PRO</p>
              <p className="text-xs text-text-medium mb-3">12/20 Free deliveries used</p>
              <div className="w-full bg-border-subtle h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-2/3"></div>
              </div>
           </div>
           
           <button
            onClick={logout}
            className="w-full flex items-center space-x-3 p-4 text-red-500 hover:bg-red-500/10 rounded-2xl transition-all font-bold"
           >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 bg-navy border-b border-border-subtle flex items-center justify-between px-4 lg:px-8 z-40">
           <div className="flex items-center space-x-4">
             <button 
               onClick={() => setIsMobileMenuOpen(true)}
               className="p-2 lg:hidden border border-border-subtle rounded-xl"
             >
               <Menu className="w-6 h-6" />
             </button>
             <h2 className="font-bold text-lg hidden sm:block">Business Portal</h2>
           </div>
           
           <div className="flex items-center space-x-4">
              <button className="p-2 rounded-xl border border-border-subtle hover:bg-primary/10 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full blur-[1px]"></span>
              </button>
              <div className="h-8 w-px bg-border-subtle hidden lg:block"></div>
              <div className="flex items-center space-x-3 pl-2">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-bold truncate max-w-[140px] uppercase tracking-tight">{user?.name}</p>
                  <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Verified Merchant</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
                  {user?.name.charAt(0)}
                </div>
              </div>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
           <motion.div
             key={location.pathname}
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.2 }}
           >
             {children}
           </motion.div>
        </main>
        
        {/* Mobile Nav (Bottom) */}
        <nav className="h-20 bg-navy border-t border-border-subtle lg:hidden flex items-center justify-around px-2 pb-safe">
           {menuItems.map(item => (
             <Link 
               key={item.path} 
               to={item.path} 
               className={`flex flex-col items-center justify-center space-y-1 w-full ${location.pathname === item.path ? 'text-primary' : 'text-text-light'}`}
             >
               {item.icon}
               <span className="text-[10px] font-bold">{item.label}</span>
             </Link>
           ))}
        </nav>
      </div>
    </div>
  );
};

export default BusinessLayout;
