import React from 'react';
import { motion } from 'framer-motion';
import { User, Settings, Bell, Shield, LogOut, ChevronRight, Camera, HelpCircle, MapPin } from 'lucide-react';
import CustomerLayout from './layout/CustomerLayout';
import { useAuthStore } from '../../lib/store';
import { Link } from 'react-router-dom';

export default function CustomerProfile() {
  const { user, logout } = useAuthStore();

  return (
    <CustomerLayout>
      <div className="p-6 space-y-8">
        <h1 className="text-2xl font-bold">Profile</h1>

        {/* Profile Header */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-white text-4xl font-bold border-4 border-navy">
              {user?.name.charAt(0)}
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full border-2 border-navy shadow-lg">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <h2 className="mt-4 text-xl font-bold">{user?.name}</h2>
          <p className="text-text-light text-sm">{user?.email}</p>
        </div>

        {/* Menu Groups */}
        <div className="space-y-6">
          <section>
            <h3 className="text-xs font-bold text-text-light uppercase tracking-wider mb-4 px-2">Account Settings</h3>
            <div className="bg-navy rounded-3xl border border-border-subtle overflow-hidden">
               <MenuItem icon={<User className="w-5 h-5" />} label="Personal Information" path="/customer/profile/info" />
               <MenuItem icon={<MapPin className="w-5 h-5" />} label="Saved Addresses" path="/customer/profile/addresses" />
               <MenuItem icon={<Bell className="w-5 h-5" />} label="Notifications" />
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold text-text-light uppercase tracking-wider mb-4 px-2">Support & Info</h3>
            <div className="bg-navy rounded-3xl border border-border-subtle overflow-hidden">
               <MenuItem icon={<Shield className="w-5 h-5" />} label="Privacy Policy" />
               <MenuItem icon={<HelpCircle className="w-5 h-5" />} label="Help Center" />
               <MenuItem icon={<Settings className="w-5 h-5" />} label="App Settings" />
            </div>
          </section>

          <button 
            onClick={logout}
            className="w-full p-4 bg-red-500/10 text-red-500 font-bold rounded-2xl flex items-center justify-center space-x-3"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </CustomerLayout>
  );
}

const MenuItem = ({ icon, label, path }: any) => {
  const content = (
    <>
      <div className="flex items-center space-x-4">
        <div className="text-text-light group-hover:text-primary transition-colors">{icon}</div>
        <span className="text-sm font-bold">{label}</span>
      </div>
      <ChevronRight className="w-4 h-4 text-text-light" />
    </>
  );

  if (path) {
    return (
      <Link to={path} className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-border-subtle last:border-0 group">
        {content}
      </Link>
    );
  }

  return (
    <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-border-subtle last:border-0 group">
      {content}
    </button>
  );
};
