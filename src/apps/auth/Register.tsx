import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Truck, ShieldCheck, ShoppingBag } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="min-h-screen flex items-center justify-center p-4 bg-bg-light"
    >
      <div className="w-full max-w-2xl bg-white dark:bg-navy p-8 rounded-2xl shadow-xl border border-border-subtle">
        <button 
          onClick={() => navigate('/login')}
          className="mb-8 flex items-center text-text-medium hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Login
        </button>

        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-2">Join Shopmove</h1>
          <p className="text-text-medium text-lg">Choose how you want to use the platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <RoleCard 
            icon={<User className="w-8 h-8" />}
            title="Customer"
            description="Order food, groceries, and more from local stores."
            onClick={() => {}}
          />
          <RoleCard 
            icon={<Truck className="w-8 h-8" />}
            title="Rider"
            description="Deliver orders and earn money on your own schedule."
            onClick={() => {}}
          />
          <RoleCard 
            icon={<ShoppingBag className="w-8 h-8" />}
            title="Business"
            description="Expand your reach and sell to more customers."
            onClick={() => {}}
          />
          <RoleCard 
            icon={<ShieldCheck className="w-8 h-8" />}
            title="Admin"
            description="Manage platform operations and monitor growth."
            onClick={() => {}}
          />
        </div>
      </div>
    </motion.div>
  );
};

const RoleCard = ({ icon, title, description, onClick }: any) => (
  <motion.button
    whileHover={{ y: -5, shadow: "0 10px 25px -5px rgba(0,0,0,0.1)" }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="p-6 text-left border border-border-subtle rounded-2xl hover:border-primary transition-all flex flex-col space-y-4 h-full group"
  >
    <div className="p-3 bg-light-blue dark:bg-primary/20 text-primary rounded-xl w-fit group-hover:bg-primary group-hover:text-white transition-colors">
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-bold mb-1">{title}</h3>
      <p className="text-text-medium text-sm leading-relaxed">{description}</p>
    </div>
  </motion.button>
);

export default Register;
