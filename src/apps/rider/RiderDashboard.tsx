import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Clock, Package, DollarSign, ChevronRight, CheckCircle2 } from 'lucide-react';
import RiderLayout from './layout/RiderLayout';
import { formatPrice } from '../../lib/utils';

const RiderApp = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [showAlert, setShowAlert] = useState(false);

  // Toggle alert every few seconds for demo
  React.useEffect(() => {
    const timer = setTimeout(() => setShowAlert(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <RiderLayout>
      <div className="space-y-6">
        {/* Earnings Card */}
        <section className="bg-navy p-6 rounded-3xl text-white shadow-xl shadow-navy/20 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-white/60 text-sm font-medium mb-1">Total Earnings Today</p>
            <h2 className="text-3xl font-bold mb-4">{formatPrice(12450)}</h2>
            <div className="flex space-x-6 items-center text-xs font-bold text-white/80">
               <div className="flex items-center">
                 <Package className="w-4 h-4 mr-2 text-success" />
                 12 Deliveries
               </div>
               <div className="flex items-center">
                 <Clock className="w-4 h-4 mr-2 text-warning" />
                 6.5 Hours
               </div>
            </div>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
        </section>

        {/* Status Section */}
        <section>
          <div className="flex justify-between items-center mb-4">
             <h3 className="font-bold text-lg">Available Jobs</h3>
             <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-bold">12 NEAR YOU</span>
          </div>
          
          <div className="space-y-4">
            <AvailableJob 
              business="Mama Cass" 
              distance="1.2 km" 
              pay={1200} 
              pickup="12, Lekki Phase 1" 
              dropoff="Civic Center, VI" 
            />
            <AvailableJob 
               business="Chicken Republic" 
               distance="2.4 km" 
               pay={850} 
               pickup="Admiralty Way, Lekki" 
               dropoff="Ikoyi Club Road" 
            />
          </div>
        </section>

        {/* Incoming Alert Overlay */}
        <AnimatePresence>
          {showAlert && (
            <div className="fixed inset-0 z-[100] flex items-end justify-center p-6 bg-black/40 backdrop-blur-sm">
              <IncomingJobAlert 
                onAccept={() => setShowAlert(false)} 
                onReject={() => setShowAlert(false)} 
              />
            </div>
          )}
        </AnimatePresence>
      </div>
    </RiderLayout>
  );
};

const AvailableJob = ({ business, distance, pay, pickup, dropoff }: any) => (
  <motion.button
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.98 }}
    className="w-full bg-white dark:bg-navy p-5 rounded-2xl border border-border-subtle shadow-sm text-left group"
  >
    <div className="flex justify-between items-start mb-4">
       <div>
         <h4 className="font-bold text-base group-hover:text-primary transition-colors">{business}</h4>
         <p className="text-xs text-text-light font-bold flex items-center">
           <Navigation className="w-3 h-3 mr-1" />
           {distance} away
         </p>
       </div>
       <div className="text-right">
         <p className="text-lg font-bold text-success">{formatPrice(pay)}</p>
         <p className="text-[10px] text-text-light font-bold uppercase">Estimated Pay</p>
       </div>
    </div>
    
    <div className="space-y-3 relative">
       <div className="absolute left-1.5 top-3 bottom-3 w-0.5 bg-border-subtle"></div>
       <div className="flex items-center space-x-3 text-sm">
         <div className="w-3 h-3 rounded-full bg-primary ring-2 ring-primary/20 z-10"></div>
         <p className="text-text-medium font-medium truncate">{pickup}</p>
       </div>
       <div className="flex items-center space-x-3 text-sm">
         <div className="w-3 h-3 rounded-full bg-warning ring-2 ring-warning/20 z-10"></div>
         <p className="text-text-medium font-medium truncate">{dropoff}</p>
       </div>
    </div>
  </motion.button>
);

const IncomingJobAlert = ({ onAccept, onReject }: any) => {
  const [progress, setProgress] = React.useState(100);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => Math.max(0, p - 0.5));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (progress === 0) {
      onReject();
    }
  }, [progress, onReject]);

  return (
    <motion.div
      initial={{ y: 300, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 300, opacity: 0 }}
      className="w-full bg-white dark:bg-navy rounded-t-[40px] p-8 shadow-2xl relative overflow-hidden"
    >
      {/* Background Pulse */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute inset-x-0 top-0 h-40 bg-primary/10 rounded-full -translate-y-1/2 blur-2xl"
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-20 h-20 mb-6 relative">
           <svg className="w-full h-full" viewBox="0 0 100 100">
             <circle 
               cx="50" cy="50" r="45" 
               className="stroke-border-subtle fill-none" 
               strokeWidth="8"
             />
             <motion.circle 
                cx="50" cy="50" r="45" 
                className={`fill-none ${progress < 20 ? 'stroke-danger' : 'stroke-primary'}`}
                strokeWidth="8" 
                strokeDasharray="283" 
                strokeDashoffset={283 - (283 * progress) / 100}
                strokeLinecap="round"
             />
           </svg>
           <div className="absolute inset-0 flex items-center justify-center font-bold text-xl">
             {Math.ceil(progress / 10)}s
           </div>
        </div>

        <h2 className="text-2xl font-bold mb-2">New Delivery Request!</h2>
        <p className="text-text-medium font-medium mb-8 text-center px-4">
          Pick up from <span className="font-bold text-text-dark">Mama Cass</span> and deliver to <span className="font-bold text-text-dark">Lekki Phase 1</span>
        </p>

        <div className="flex items-center justify-between w-full mb-8 px-8">
           <div className="text-center">
             <p className="text-xs text-text-light font-bold">EARNINGS</p>
             <p className="text-2xl font-bold text-success">{formatPrice(1850)}</p>
           </div>
           <div className="w-px h-12 bg-border-subtle"></div>
           <div className="text-center">
             <p className="text-xs text-text-light font-bold">DISTANCE</p>
             <p className="text-2xl font-bold text-text-dark">3.2 km</p>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
           <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onReject}
              className="py-4 bg-bg-light dark:bg-navy-dark text-text-medium font-bold rounded-2xl border border-border-subtle"
           >
             Reject
           </motion.button>
           <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onAccept}
              className="py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/30"
           >
             Accept Job
           </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default RiderApp;
