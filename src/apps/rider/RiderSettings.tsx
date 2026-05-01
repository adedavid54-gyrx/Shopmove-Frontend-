import React from 'react';
import { motion } from 'framer-motion';
import { User, Settings, Bell, Shield, LogOut, ChevronRight, Camera, HelpCircle, MapPin, Star, Phone } from 'lucide-react';
import RiderLayout from './layout/RiderLayout';
import { useAuthStore } from '../../lib/store';

export default function RiderSettings() {
  const { user, logout } = useAuthStore();

  return (
    <RiderLayout>
      <div className="space-y-8">
        <h1 className="text-2xl font-bold">Rider Profile</h1>

        {/* Profile Header */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center text-white text-4xl font-bold border-4 border-navy shadow-2xl">
              {user?.name.charAt(0)}
            </div>
          </div>
          <h2 className="mt-4 text-xl font-bold">{user?.name}</h2>
          <div className="flex items-center space-x-1 mt-1">
             <Star className="w-4 h-4 text-warning fill-warning" />
             <span className="text-sm font-bold">4.9 • Super Rider</span>
          </div>
        </div>

        {/* Performance Stats */}
        <div className="grid grid-cols-3 gap-2 px-1">
           <div className="bg-navy p-3 rounded-2xl border border-border-subtle text-center">
              <p className="text-lg font-bold">98%</p>
              <p className="text-[8px] text-text-light font-bold uppercase">Acceptance</p>
           </div>
           <div className="bg-navy p-3 rounded-2xl border border-border-subtle text-center">
              <p className="text-lg font-bold">4.9</p>
              <p className="text-[8px] text-text-light font-bold uppercase">Rating</p>
           </div>
           <div className="bg-navy p-3 rounded-2xl border border-border-subtle text-center">
              <p className="text-lg font-bold">128</p>
              <p className="text-[8px] text-text-light font-bold uppercase">Deliveries</p>
           </div>
        </div>

        {/* Menu Groups */}
        <div className="space-y-6">
          <section>
            <h3 className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-3 px-2">Account</h3>
            <div className="bg-navy rounded-3xl border border-border-subtle overflow-hidden">
               <MenuItem icon={<User className="w-5 h-5" />} label="Personal Details" />
               <MenuItem icon={<Phone className="w-5 h-5" />} label="Phone Verification" />
               <MenuItem icon={<MapPin className="w-5 h-5" />} label="Service Area" />
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-bold text-text-light uppercase tracking-widest mb-3 px-2">Security</h3>
            <div className="bg-navy rounded-3xl border border-border-subtle overflow-hidden">
               <MenuItem icon={<Shield className="w-5 h-5" />} label="Vehicle Info" />
               <MenuItem icon={<Bell className="w-5 h-5" />} label="Job Alerts" />
               <MenuItem icon={<HelpCircle className="w-5 h-5" />} label="Rider Support" />
            </div>
          </section>

          <button 
            onClick={logout}
            className="w-full p-4 bg-red-500/10 text-red-500 font-bold rounded-2xl flex items-center justify-center space-x-3"
          >
            <LogOut className="w-5 h-5" />
            <span>Go Offline & Payout</span>
          </button>
        </div>
      </div>
    </RiderLayout>
  );
}

const MenuItem = ({ icon, label }: any) => (
  <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-border-subtle last:border-0 group text-left">
    <div className="flex items-center space-x-4">
      <div className="text-text-light group-hover:text-primary transition-colors">{icon}</div>
      <span className="text-sm font-bold">{label}</span>
    </div>
    <ChevronRight className="w-4 h-4 text-text-light" />
  </button>
);
