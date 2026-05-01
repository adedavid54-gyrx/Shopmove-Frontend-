import React from 'react';
import { motion } from 'framer-motion';
import { History, Search, Filter, ChevronRight, Package, CheckCircle2, Clock } from 'lucide-react';
import CustomerLayout from './layout/CustomerLayout';
import { formatPrice } from '../../lib/utils';

export default function CustomerActivity() {
  const activities = [
    { id: 'SM-1042', status: 'In Progress', date: 'Today, 10:45 AM', price: 1500, type: 'Food' },
    { id: 'SM-0985', status: 'Completed', date: 'Yesterday, 6:30 PM', price: 850, type: 'Documents' },
    { id: 'SM-0921', status: 'Completed', date: '28 Apr, 1:15 PM', price: 2100, type: 'Grocery' },
  ];

  return (
    <CustomerLayout>
      <div className="p-6 space-y-6">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Activity</h1>
          <button className="p-2 bg-navy rounded-xl border border-border-subtle">
            <Filter className="w-5 h-5 text-text-light" />
          </button>
        </header>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" />
          <input 
            type="text" 
            placeholder="Search orders..." 
            className="w-full pl-12 pr-4 py-4 bg-navy rounded-2xl border border-border-subtle outline-none focus:border-primary text-sm"
          />
        </div>

        <div className="space-y-4">
          {activities.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-4 bg-navy rounded-2xl border border-border-subtle flex items-center justify-between group"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${item.status === 'Completed' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'}`}>
                  {item.status === 'Completed' ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{item.id} • {item.type}</h4>
                  <p className="text-xs text-text-light">{item.date}</p>
                </div>
              </div>
              <div className="text-right flex items-center space-x-3">
                <div className="text-sm font-bold">{formatPrice(item.price)}</div>
                <ChevronRight className="w-4 h-4 text-text-light group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </CustomerLayout>
  );
}
