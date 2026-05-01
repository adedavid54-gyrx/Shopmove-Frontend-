import React from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../lib/store';
import { 
  LogIn, 
  UserPlus, 
  User, 
  Truck, 
  ShieldCheck, 
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [loading, setLoading] = React.useState(false);

  const roles = [
    { id: 'customer', label: 'Customer', icon: <User className="w-6 h-6" />, desc: 'Order & track deliveries' },
    { id: 'rider', label: 'Rider', icon: <Truck className="w-6 h-6" />, desc: 'Earn money delivering' },
    { id: 'business', label: 'Business', icon: <ShoppingBag className="w-6 h-6" />, desc: 'Manage store orders' },
    { id: 'admin', label: 'Admin', icon: <ShieldCheck className="w-6 h-6" />, desc: 'Platform management' },
  ] as const;

  const handleLogin = (role: 'admin' | 'customer' | 'rider' | 'business') => {
    setLoading(true);
    setTimeout(() => {
      setAuth(
        { id: '1', name: `Test ${role}`, email: `${role}@test.com`, role },
        'dummy-token'
      );
      navigate(`/${role}`);
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-bg-light dark:bg-navy-dark"
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/30"
          >
            <span className="text-4xl font-bold text-white tracking-tighter">S</span>
          </motion.div>
          <h1 className="text-4xl font-bold text-text-dark dark:text-white mb-2">Shopmove</h1>
          <p className="text-text-medium dark:text-text-light text-lg">Select your profile to continue</p>
        </div>

        <div className="grid gap-4">
          {roles.map((role, idx) => (
            <motion.button
              key={role.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleLogin(role.id)}
              disabled={loading}
              className="w-full p-5 bg-white dark:bg-navy rounded-2xl border border-border-subtle hover:border-primary hover:shadow-lg transition-all flex items-center space-x-4 group text-left"
            >
              <div className="p-3 bg-light-blue dark:bg-primary/20 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
                {role.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-xl text-text-dark dark:text-white">{role.label}</h3>
                <p className="text-sm text-text-medium dark:text-text-light">{role.desc}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-text-light group-hover:text-primary transition-colors" />
            </motion.button>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center space-y-4">
          <button 
            onClick={() => navigate('/register')}
            className="w-full py-4 bg-white dark:bg-navy text-text-dark dark:text-white font-bold rounded-2xl border border-border-subtle flex items-center justify-center space-x-2"
          >
            <UserPlus className="w-5 h-5 text-primary" />
            <span>Create Account</span>
          </button>
          <p className="text-xs text-text-light font-medium uppercase tracking-widest">Powered by Shopmove Delivery Network</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Login;
