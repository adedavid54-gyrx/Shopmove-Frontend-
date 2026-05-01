import React from 'react';
import { motion } from 'framer-motion';
import { History, Search, Filter, ChevronRight, CheckCircle2, Clock } from 'lucide-react';
import RiderLayout from './layout/RiderLayout';
import { formatPrice } from '../../lib/utils';

export default function RiderHistory() {
  const activities = [
    { id: 'SM-1042', status: 'Completed', date: 'Today, 2:45 PM', price: 1850, from: 'Mama Cass', to: 'Lekki' },
    { id: 'SM-0985', status: 'Completed', date: 'Today, 11:30 AM', price: 1200, from: 'Chicken Republic', to: 'VI' },
    { id: 'SM-0921', status: 'Completed', date: 'Yesterday', price: 2100, from: 'Spar Market', to: 'Ikoyi' },
  ];

  return (
    <RiderLayout>
      <div className="space-y-6">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Delivery History</h1>
          <button className="p-2 bg-navy rounded-xl border border-border-subtle">
            <Filter className="w-5 h-5 text-text-light" />
          </button>
        </header>

        <div className="space-y-4">
          {activities.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-4 bg-navy rounded-2xl border border-border-subtle flex items-center justify-between group"
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-success/10 text-success rounded-xl">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{item.from} → {item.to}</h4>
                  <p className="text-xs text-text-light">{item.date} • {item.id}</p>
                </div>
              </div>
              <div className="text-right flex items-center space-x-3">
                <div className="text-sm font-bold text-success">+{formatPrice(item.price)}</div>
                <ChevronRight className="w-4 h-4 text-text-light group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </RiderLayout>
  );
}
