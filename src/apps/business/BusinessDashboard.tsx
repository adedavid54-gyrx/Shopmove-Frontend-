import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  Clock, 
  ArrowRight, 
  TrendingUp, 
  ChevronRight,
  Package,
  CheckCircle2,
  MoreVertical,
  Search
} from 'lucide-react';
import BusinessLayout from './layout/BusinessLayout';
import { useAuthStore } from '../../lib/store';
import { formatPrice } from '../../lib/utils';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const chartData = [
  { day: 'Mon', count: 12 },
  { day: 'Tue', count: 19 },
  { day: 'Wed', count: 15 },
  { day: 'Thu', count: 22 },
  { day: 'Fri', count: 30 },
  { day: 'Sat', count: 45 },
  { day: 'Sun', count: 38 },
];

const BusinessApp = () => {
  const { user } = useAuthStore();

  return (
    <BusinessLayout>
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">Hello, {user?.name}</h1>
            <p className="text-text-medium text-lg">Manage your storefront and deliveries.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/30 flex items-center space-x-3 w-fit"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Create New Delivery</span>
          </motion.button>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BizStat 
            label="Total Orders" 
            value="1,248" 
            trend="+18%" 
            icon={<Package className="w-6 h-6 text-primary" />} 
          />
          <BizStat 
            label="Successful Deliveries" 
            value="98.2%" 
            trend="+0.5%" 
            icon={<CheckCircle2 className="w-6 h-6 text-success" />} 
          />
          <BizStat 
            label="Total Spend" 
            value={formatPrice(452000)} 
            trend="+12%" 
            icon={<TrendingUp className="w-6 h-6 text-warning" />} 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Chart Section */}
           <div className="lg:col-span-2 bg-white dark:bg-navy p-8 rounded-3xl border border-border-subtle shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold">Delivery Activity</h3>
                <select className="bg-bg-light dark:bg-navy-dark border-none outline-none text-sm font-bold px-4 py-2 rounded-xl">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    />
                    <Line type="monotone" dataKey="count" stroke="#1A56DB" strokeWidth={3} dot={{fill: '#1A56DB', r: 4}} activeDot={{r: 6}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
           </div>

           {/* Active Deliveries Peek */}
           <div className="bg-white dark:bg-navy p-8 rounded-3xl border border-border-subtle shadow-sm">
             <h3 className="text-xl font-bold mb-6">Active Deliveries</h3>
             <div className="space-y-6">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center space-x-4">
                       <div className="w-12 h-12 bg-light-blue dark:bg-primary/10 rounded-xl flex items-center justify-center text-primary font-bold">
                         {i}
                       </div>
                       <div>
                         <h4 className="font-bold text-sm">#ORD-554{i}</h4>
                         <p className="text-xs text-text-light font-medium flex items-center">
                           <Clock className="w-3 h-3 mr-1" />
                           Estimated: 25m
                         </p>
                       </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-text-light group-hover:text-primary transition-colors" />
                 </div>
               ))}
               <button className="w-full py-4 text-primary font-bold text-sm hover:bg-light-blue dark:hover:bg-primary/10 rounded-xl transition-all">
                 View all trackings
               </button>
             </div>
           </div>
        </div>

        {/* Upcoming Orders Section */}
        <div className="bg-white dark:bg-navy rounded-3xl border border-border-subtle shadow-sm overflow-hidden">
           <div className="p-8 border-b border-border-subtle flex justify-between items-center">
              <h3 className="text-2xl font-bold">Order Queue</h3>
              <div className="flex items-center space-x-2">
                 <button className="p-2 border border-border-subtle rounded-xl hover:bg-bg-light transition-colors">
                   <Search className="w-4 h-4" />
                 </button>
                 <button className="p-2 border border-border-subtle rounded-xl hover:bg-bg-light transition-colors">
                    <MoreVertical className="w-4 h-4" />
                 </button>
              </div>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full">
               <thead>
                 <tr className="bg-bg-light dark:bg-navy-dark text-left">
                   <th className="px-8 py-6 text-xs font-bold text-text-light uppercase">Order</th>
                   <th className="px-8 py-6 text-xs font-bold text-text-light uppercase">Destination</th>
                   <th className="px-8 py-6 text-xs font-bold text-text-light uppercase">Rider</th>
                   <th className="px-8 py-6 text-xs font-bold text-text-light uppercase">Status</th>
                   <th className="px-8 py-6 text-xs font-bold text-text-light uppercase">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-border-subtle">
                 {[1, 2, 3, 4].map((i) => (
                   <tr key={i} className="hover:bg-bg-light/50 transition-colors">
                     <td className="px-8 py-6">
                       <p className="font-bold">Large Veggie Pizza</p>
                       <p className="text-xs text-text-light">Qty: 2 • ID: #884{i}</p>
                     </td>
                     <td className="px-8 py-6">
                       <p className="font-medium text-sm">Zone 4, Federal Govt Area</p>
                       <p className="text-xs text-text-light">Lagos State</p>
                     </td>
                     <td className="px-8 py-6 flex items-center space-x-3">
                       <div className="w-8 h-8 rounded-full bg-border-subtle"></div>
                       <p className="text-sm font-medium">Babatunde K.</p>
                     </td>
                     <td className="px-8 py-6">
                        <span className="px-3 py-1 bg-cyan-100 text-cyan-600 rounded-lg text-xs font-bold uppercase tracking-wider">In Transit</span>
                     </td>
                     <td className="px-8 py-6">
                        <button className="text-primary font-bold text-sm">Details</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </BusinessLayout>
  );
};

const BizStat = ({ label, value, trend, icon }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white dark:bg-navy p-8 rounded-3xl border border-border-subtle shadow-sm flex items-start justify-between group"
  >
    <div className="space-y-4">
       <div className="p-4 bg-bg-light dark:bg-navy-dark rounded-2xl w-fit group-hover:bg-primary/10 transition-colors">
         {icon}
       </div>
       <div>
         <p className="text-text-light text-sm font-bold uppercase tracking-wider mb-1">{label}</p>
         <h4 className="text-3xl font-bold">{value}</h4>
       </div>
    </div>
    <div className="text-success font-bold text-sm bg-success/10 px-2 py-1 rounded-lg">
      {trend}
    </div>
  </motion.div>
);

export default BusinessApp;
