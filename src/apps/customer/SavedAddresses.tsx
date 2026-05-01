import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Plus, ChevronLeft, Trash2, Home, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CustomerLayout from './layout/CustomerLayout';

export default function SavedAddresses() {
  const navigate = useNavigate();

  const addresses = [
    { id: 1, label: 'Home', address: '12, Lekki Phase 1, Lagos', icon: <Home className="w-4 h-4" /> },
    { id: 2, label: 'Office', address: 'Civic Center, VI, Lagos', icon: <Briefcase className="w-4 h-4" /> },
  ];

  return (
    <CustomerLayout>
      <div className="p-6 space-y-8">
        <div className="flex items-center space-x-4">
           <button onClick={() => navigate(-1)} className="p-2 border border-border-subtle rounded-xl">
             <ChevronLeft className="w-5 h-5" />
           </button>
           <h2 className="font-bold text-xl">Saved Addresses</h2>
        </div>

        <div className="space-y-4">
           {addresses.map((addr) => (
             <div key={addr.id} className="p-5 bg-navy border border-border-subtle rounded-3xl flex items-center space-x-4 group">
                <div className="p-3 bg-primary/10 text-primary rounded-xl">
                   {addr.icon}
                </div>
                <div className="flex-1 min-w-0">
                   <h4 className="font-bold text-sm">{addr.label}</h4>
                   <p className="text-xs text-text-light truncate">{addr.address}</p>
                </div>
                <button className="p-2 text-text-light hover:text-red-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
             </div>
           ))}

           <button className="w-full p-5 border-2 border-dashed border-border-subtle rounded-3xl flex items-center justify-center space-x-2 text-text-light hover:border-primary hover:text-primary transition-all">
              <Plus className="w-5 h-5" />
              <span className="font-bold">Add New Address</span>
           </button>
        </div>
      </div>
    </CustomerLayout>
  );
}
