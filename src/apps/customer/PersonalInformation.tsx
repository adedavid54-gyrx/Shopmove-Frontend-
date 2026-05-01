import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, ChevronLeft, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CustomerLayout from './layout/CustomerLayout';
import { useAuthStore } from '../../lib/store';

export default function PersonalInformation() {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  return (
    <CustomerLayout>
      <div className="p-6 space-y-8">
        <div className="flex items-center space-x-4">
           <button onClick={() => navigate(-1)} className="p-2 border border-border-subtle rounded-xl">
             <ChevronLeft className="w-5 h-5" />
           </button>
           <h2 className="font-bold text-xl">Personal Info</h2>
        </div>

        <div className="space-y-6">
           <div className="space-y-2">
              <label className="text-xs font-bold text-text-light uppercase tracking-widest px-1">Full Name</label>
              <div className="relative">
                 <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" />
                 <input 
                   type="text" 
                   defaultValue={user?.name}
                   className="w-full pl-12 pr-4 py-4 bg-navy border border-border-subtle rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"
                 />
              </div>
           </div>

           <div className="space-y-2">
              <label className="text-xs font-bold text-text-light uppercase tracking-widest px-1">Email Address</label>
              <div className="relative">
                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" />
                 <input 
                   type="email" 
                   defaultValue={user?.email}
                   className="w-full pl-12 pr-4 py-4 bg-navy border border-border-subtle rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"
                 />
              </div>
           </div>

           <div className="space-y-2">
              <label className="text-xs font-bold text-text-light uppercase tracking-widest px-1">Phone Number</label>
              <div className="relative">
                 <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" />
                 <input 
                   type="tel" 
                   placeholder="+234 800 000 0000"
                   className="w-full pl-12 pr-4 py-4 bg-navy border border-border-subtle rounded-2xl outline-none focus:ring-2 focus:ring-primary/20"
                 />
              </div>
           </div>

           <motion.button
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.98 }}
             className="w-full py-5 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center space-x-3"
           >
             <Save className="w-5 h-5" />
             <span>Save Changes</span>
           </motion.button>
        </div>
      </div>
    </CustomerLayout>
  );
}
