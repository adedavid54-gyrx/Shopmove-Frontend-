import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Phone, MessageSquare, ChevronLeft, Package, Clock, ShieldCheck } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import CustomerLayout from './layout/CustomerLayout';

export default function OrderTracking() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <CustomerLayout>
      <div className="flex flex-col h-full">
        {/* Map Placeholder */}
        <div className="h-[40vh] bg-navy relative overflow-hidden">
           <div className="absolute inset-0 opacity-20">
              <div className="absolute w-full h-full border-2 border-primary/20 rounded-full scale-150 animate-pulse" />
              <div className="absolute w-full h-full border-2 border-primary/10 rounded-full scale-[2] animate-pulse delay-700" />
           </div>
           
           {/* Pulsing Dot (Rider) */}
           <motion.div 
             animate={{ scale: [1, 1.2, 1], x: [0, 20, 10, 0], y: [0, -10, 5, 0] }}
             transition={{ duration: 10, repeat: Infinity }}
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-full shadow-2xl shadow-primary flex items-center justify-center text-white"
           >
              <Navigation className="w-4 h-4 rotate-45" />
           </motion.div>

           <button 
             onClick={() => navigate(-1)}
             className="absolute top-4 left-4 p-3 bg-navy/80 backdrop-blur-md rounded-2xl border border-border-subtle"
           >
             <ChevronLeft className="w-5 h-5" />
           </button>
        </div>

        {/* Tracking Details */}
        <div className="flex-1 bg-navy-dark -mt-10 rounded-t-[40px] px-6 pt-8 space-y-8 relative z-10 border-t border-border-subtle/50">
           <div className="w-12 h-1 bg-border-subtle rounded-full mx-auto -mt-2 mb-8 opacity-20" />
           
           <div className="flex justify-between items-start">
              <div>
                 <h2 className="text-2xl font-bold">SM-{id || '1042'}</h2>
                 <p className="text-text-medium font-bold">Arriving in 12 mins</p>
              </div>
              <div className="px-3 py-1 bg-primary/20 text-primary rounded-lg text-xs font-bold">LIVE</div>
           </div>

           {/* Rider Card */}
           <div className="p-4 bg-navy rounded-3xl border border-border-subtle flex items-center justify-between">
              <div className="flex items-center space-x-4">
                 <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white font-bold">B</div>
                 <div>
                    <h4 className="font-bold">Babatunde K.</h4>
                    <p className="text-xs text-text-light">Professional Rider • 4.9⭐</p>
                 </div>
              </div>
              <div className="flex space-x-2">
                 <button className="p-3 bg-primary/10 text-primary rounded-xl"><Phone className="w-5 h-5" /></button>
                 <button className="p-3 bg-white/5 text-text-light rounded-xl"><MessageSquare className="w-5 h-5" /></button>
              </div>
           </div>

           {/* Delivery Status */}
           <div className="space-y-6">
              <StatusStep icon={<ShieldCheck className="w-4 h-4" />} label="Order Confirmed" time="10:30 AM" active done />
              <StatusStep icon={<Package className="w-4 h-4" />} label="Picking up from Mama Cass" time="10:45 AM" active done />
              <StatusStep icon={<Clock className="w-4 h-4" />} label="Heading to you" active />
              <StatusStep icon={<MapPin className="w-4 h-4" />} label="Delivered" />
           </div>
        </div>
      </div>
    </CustomerLayout>
  );
}

const StatusStep = ({ icon, label, time, active, done }: any) => (
  <div className="flex items-start space-x-4 relative">
    <div className={`p-2 rounded-lg z-10 ${active ? 'bg-primary text-white' : 'bg-navy border border-border-subtle text-text-light'}`}>
       {icon}
    </div>
    <div className="flex-1">
       <p className={`text-sm font-bold ${active ? 'text-white' : 'text-text-light'}`}>{label}</p>
       {time && <p className="text-[10px] text-text-light font-bold uppercase">{time}</p>}
    </div>
    {done && <CheckCircle2 className="w-4 h-4 text-success" />}
  </div>
);

const CheckCircle2 = ({ className }: any) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);
