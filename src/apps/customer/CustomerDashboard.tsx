import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Navigation, ChevronRight, Package, Clock, Star } from 'lucide-react';
import CustomerLayout from './layout/CustomerLayout';
import { useAuthStore } from '../../lib/store';
import { Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user } = useAuthStore();

  return (
    <CustomerLayout>
      <div className="p-6 space-y-8">
        {/* Welcome Section */}
        <section>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-text-medium font-medium mb-1"
          >
            Hello, {user?.name.split(' ')[0]} 👋
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl font-bold"
          >
            Where are we sending to today?
          </motion.h1>
        </section>

        {/* Search / Quick Order */}
        <section className="bg-primary p-6 rounded-3xl text-white shadow-xl shadow-primary/20 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Send a Package</h3>
            <p className="text-white/80 text-sm mb-6">Delivery in under 45 minutes guaranteed.</p>
            <Link to="/customer/new-order" className="bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm inline-flex items-center">
              New Delivery Order
              <ChevronRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        </section>

        {/* Current Order Tracking Peek */}
        <section className="bg-white dark:bg-navy p-5 rounded-2xl border border-border-subtle shadow-sm flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-light-blue dark:bg-primary/10 rounded-xl text-primary">
              <Package className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <p className="text-xs text-text-light font-bold uppercase tracking-wider">Active Order</p>
              <h4 className="font-bold">SM-1042 Picking Up</h4>
            </div>
          </div>
          <Link to="/customer/track/1042" className="text-primary font-bold text-sm">Track</Link>
        </section>

        {/* Categories / Services */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Our Services</h3>
            <button className="text-primary text-sm font-semibold">View all</button>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <ServiceBtn icon="🍔" label="Food" color="bg-orange-100" />
            <ServiceBtn icon="🥦" label="Grocery" color="bg-green-100" />
            <ServiceBtn icon="💊" label="Health" color="bg-red-100" />
            <ServiceBtn icon="📦" label="Courier" color="bg-blue-100" />
          </div>
        </section>

        {/* Recent Addresses */}
        <section>
           <h3 className="font-bold text-lg mb-4">Recent Places</h3>
           <div className="space-y-3">
             <AddressItem 
               title="Home" 
               address="12, Lekki Phase 1, Lagos" 
               icon={<HomeIcon className="w-5 h-5" />} 
             />
             <AddressItem 
               title="Office" 
               address="Civic Center, VI, Lagos" 
               icon={<WorkIcon className="w-5 h-5" />} 
             />
           </div>
        </section>

        {/* Local Favorites */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Near You</h3>
          </div>
          <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
            <BusinessCard 
              name="Mama Cass" 
              rating="4.8" 
              time="20-30 min" 
              img="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=150&fit=crop" 
            />
            <BusinessCard 
              name="Chicken Republic" 
              rating="4.5" 
              time="15-25 min" 
              img="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=150&fit=crop" 
            />
          </div>
        </section>
      </div>
    </CustomerLayout>
  );
};

const ServiceBtn = ({ icon, label, color }: any) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    className="flex flex-col items-center space-y-2"
  >
    <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-2xl shadow-sm`}>
      {icon}
    </div>
    <span className="text-xs font-semibold text-text-medium">{label}</span>
  </motion.button>
);

const AddressItem = ({ title, address, icon }: any) => (
  <button className="w-full flex items-center space-x-4 p-4 hover:bg-bg-light dark:hover:bg-navy-dark transition-colors group">
    <div className="p-2 bg-border-subtle rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
      {icon}
    </div>
    <div className="text-left flex-1 min-w-0">
      <h4 className="font-bold text-sm">{title}</h4>
      <p className="text-xs text-text-light truncate">{address}</p>
    </div>
    <ChevronRight className="w-4 h-4 text-text-light" />
  </button>
);

const BusinessCard = ({ name, rating, time, img }: any) => (
  <motion.div 
    whileHover={{ y: -4 }}
    className="min-w-[160px] bg-white dark:bg-navy rounded-2xl border border-border-subtle shadow-sm overflow-hidden"
  >
    <div className="h-24 bg-gray-200">
      <img src={img} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    </div>
    <div className="p-3">
      <h4 className="font-bold text-sm mb-1 truncate">{name}</h4>
      <div className="flex items-center space-x-2 text-[10px] text-text-light font-bold">
        <div className="flex items-center text-warning">
          <Star className="w-3 h-3 fill-current mr-0.5" />
          {rating}
        </div>
        <span>•</span>
        <div className="flex items-center">
          <Clock className="w-3 h-3 mr-0.5" />
          {time}
        </div>
      </div>
    </div>
  </motion.div>
);

const HomeIcon = ({ className }: any) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const WorkIcon = ({ className }: any) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

export default CustomerDashboard;
