import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, MapPin, Clock, ChevronRight, User, Phone, CheckCircle2, Navigation } from 'lucide-react';
import BusinessLayout from './layout/BusinessLayout';

export default function BusinessActiveOrders() {
  const activeOrders = [
    { id: 'ORD-5541', customer: 'David A.', rider: 'Babatunde K.', status: 'Heading to Store', time: '12m away', items: '2x Large Pizza, 1x Coke' },
    { id: 'ORD-5542', customer: 'Sarah O.', rider: 'Segun M.', status: 'In Transit', time: '20m away', items: '1x Burger Box' },
  ];

  return (
    <BusinessLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <header>
           <h1 className="text-3xl font-bold">Active Deliveries</h1>
           <p className="text-text-medium">Live tracking of your current orders.</p>
        </header>

        <div className="grid gap-6">
          {activeOrders.map((order, idx) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-navy border border-border-subtle rounded-3xl overflow-hidden shadow-lg"
            >
              <div className="p-6 border-b border-border-subtle flex items-center justify-between bg-navy-dark/30">
                 <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-xl">
                       <Package className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                       <h3 className="font-bold">{order.id}</h3>
                       <p className="text-xs text-text-light">{order.items}</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest">{order.status}</span>
                 </div>
              </div>
              
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                       <div className="w-10 h-10 rounded-full bg-border-subtle flex items-center justify-center text-white">
                          <User className="w-6 h-6" />
                       </div>
                       <div>
                          <p className="text-xs text-text-light font-bold">CUSTOMER</p>
                          <p className="font-bold">{order.customer}</p>
                       </div>
                    </div>
                    <div className="flex items-center space-x-4">
                       <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success">
                          <Navigation className="w-6 h-6" />
                       </div>
                       <div>
                          <p className="text-xs text-text-light font-bold">RIDER</p>
                          <p className="font-bold">{order.rider}</p>
                          <p className="text-xs text-success font-bold">{order.time}</p>
                       </div>
                    </div>
                 </div>
                 
                 <div className="bg-navy-dark/50 rounded-2xl p-4 flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-2">
                       <span className="text-xs text-text-light font-bold uppercase tracking-widest">Progress</span>
                       <span className="text-xs text-primary font-bold">65%</span>
                    </div>
                    <div className="w-full bg-border-subtle h-2 rounded-full overflow-hidden">
                       <motion.div 
                          className="bg-primary h-full" 
                          initial={{ width: 0 }}
                          animate={{ width: '65%' }}
                          transition={{ duration: 1 }}
                       />
                    </div>
                    <button className="mt-6 w-full py-3 bg-primary/10 text-primary font-bold rounded-xl text-sm">
                       Tracking Map
                    </button>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </BusinessLayout>
  );
}
