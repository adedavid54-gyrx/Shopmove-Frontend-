import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Truck, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import AdminLayout from './layout/AdminLayout';
import { useSpring, animated } from '@react-spring/web';

const data = [
  { name: 'Mon', revenue: 4000, orders: 240 },
  { name: 'Tue', revenue: 3000, orders: 198 },
  { name: 'Wed', revenue: 2000, orders: 980 },
  { name: 'Thu', revenue: 2780, orders: 390 },
  { name: 'Fri', revenue: 1890, orders: 480 },
  { name: 'Sat', revenue: 2390, orders: 380 },
  { name: 'Sun', revenue: 3490, orders: 430 },
];

const AnimatedNumber = ({ value }: { value: number }) => {
  const { number } = useSpring({
    from: { number: 0 },
    number: value,
    delay: 200,
    config: { mass: 1, tension: 20, friction: 10 },
  });
  return <animated.span>{number.to((n) => n.toFixed(0))}</animated.span>;
};

const AdminDashboard = () => {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Platform Overview</h1>
          <p className="text-text-medium">Real-time performance and operational metrics.</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Revenue" 
            value={58400} 
            prefix="₦"
            trend="+12.5%" 
            up={true}
            icon={<TrendingUp className="w-6 h-6" />}
          />
          <StatCard 
            title="Active Orders" 
            value={142} 
            trend="+8.2%" 
            up={true}
            icon={<ShoppingBag className="w-6 h-6" />}
          />
          <StatCard 
            title="Total Users" 
            value={1240} 
            trend="+24.1%" 
            up={true}
            icon={<Users className="w-6 h-6" />}
          />
          <StatCard 
            title="Riders Online" 
            value={85} 
            trend="-3.4%" 
            up={false}
            icon={<Truck className="w-6 h-6" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Revenue Chart */}
          <div className="bg-white dark:bg-navy p-6 rounded-2xl border border-border-subtle shadow-sm">
            <h3 className="text-xl font-bold mb-6">Revenue Growth</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1A56DB" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#1A56DB" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#1A56DB" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Order Activity */}
          <div className="bg-white dark:bg-navy p-6 rounded-2xl border border-border-subtle shadow-sm">
            <h3 className="text-xl font-bold mb-6">Order Volume</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#EFF6FF'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="orders" fill="#1A56DB" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white dark:bg-navy rounded-2xl border border-border-subtle shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border-subtle flex justify-between items-center">
            <h3 className="text-xl font-bold">Recent Deliveries</h3>
            <button className="text-primary font-semibold text-sm hover:underline">View all</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-bg-light dark:bg-navy-dark text-left">
                  <th className="px-6 py-4 text-xs font-bold text-text-light uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-light uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-light uppercase tracking-wider">Rider</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-light uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-light uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-light uppercase tracking-wider">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="hover:bg-bg-light/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium">#SM-842{i}</td>
                    <td className="px-6 py-4 text-sm">Alex Johnson</td>
                    <td className="px-6 py-4 text-sm">David Chen</td>
                    <td className="px-6 py-4 text-sm font-bold">₦4,200</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 text-xs font-bold rounded-full bg-success/10 text-success uppercase">Completed</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-light">12 mins ago</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

const StatCard = ({ title, value, prefix = "", trend, up, icon }: any) => (
  <motion.div
    whileHover={{ y: -4, shadow: "0 10px 25px -5px rgba(0,0,0,0.1)" }}
    className="bg-white dark:bg-navy p-6 rounded-2xl border border-border-subtle shadow-sm group"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-light-blue dark:bg-primary/10 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <div className={`flex items-center text-sm font-bold ${up ? 'text-success' : 'text-danger'}`}>
        {trend}
        {up ? <ArrowUpRight className="w-4 h-4 ml-1" /> : <ArrowDownRight className="w-4 h-4 ml-1" />}
      </div>
    </div>
    <p className="text-text-light text-sm font-medium mb-1">{title}</p>
    <h2 className="text-2xl font-bold">
      {prefix}
      <AnimatedNumber value={value} />
    </h2>
  </motion.div>
);

export default AdminDashboard;
