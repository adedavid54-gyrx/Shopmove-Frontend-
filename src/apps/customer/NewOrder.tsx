import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, Package, Truck, CreditCard, ChevronLeft, ShieldCheck } from 'lucide-react';
import CustomerLayout from './layout/CustomerLayout';
import { useNavigate } from 'react-router-dom';
import { useSpring, animated } from '@react-spring/web';
import { formatPrice } from '../../lib/utils';

const NewOrder = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [distance, setDistance] = useState(0);

  const priceSpring = useSpring({
    number: distance * 250 + 500,
    from: { number: 0 },
    config: { mass: 1, tension: 200, friction: 20 },
  });

  const nextStep = () => {
    if (step < 5) {
      setStep(s => s + 1);
    } else {
      // On the last step, navigate to tracking
      navigate('/customer/track/1042');
    }
  };
  const prevStep = () => setStep(s => s - 1);

  return (
    <CustomerLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
           <button onClick={() => step === 1 ? navigate('/customer') : prevStep()} className="p-2 border border-border-subtle rounded-xl">
             <ChevronLeft className="w-5 h-5" />
           </button>
           <h2 className="font-bold text-lg">Step {step} of 5</h2>
           <div className="w-10"></div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-border-subtle h-1.5 rounded-full mb-10 overflow-hidden">
           <motion.div 
             initial={{ width: 0 }}
             animate={{ width: `${(step / 5) * 100}%` }}
             className="bg-primary h-full transition-all duration-500"
           />
        </div>

        <AnimatePresence mode="wait">
           {step === 1 && (
             <motion.div
               key="step1"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.2 }}
               className="space-y-6"
             >
                <h3 className="text-2xl font-bold">Pick-up & Drop-off</h3>
                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Pick-up from..." 
                      className="w-full pl-12 pr-4 py-4 bg-navy-dark border border-border-subtle rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 text-white placeholder:text-text-light"
                    />
                  </div>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-warning">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Deliver to..." 
                      className="w-full pl-12 pr-4 py-4 bg-navy-dark border border-border-subtle rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 text-white placeholder:text-text-light"
                      onChange={(e) => setDistance(e.target.value.length)} // Dummy logic
                    />
                  </div>
                </div>

                {/* Price Display */}
                {distance > 3 && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 bg-primary/5 border border-primary/20 rounded-3xl text-center"
                  >
                    <p className="text-sm font-bold text-primary uppercase tracking-widest mb-1">Estimated Delivery Fee</p>
                    <animated.div className="text-4xl font-bold text-text-dark">
                      {priceSpring.number.to(n => formatPrice(Math.max(500, n)))}
                    </animated.div>
                    <p className="text-xs text-text-light font-medium mt-2">Distance: ~{(distance * 0.5).toFixed(1)} km</p>
                  </motion.div>
                )}
             </motion.div>
           )}

           {step === 2 && (
             <motion.div
               key="step2"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               className="space-y-6"
             >
                <h3 className="text-2xl font-bold">What are you sending?</h3>
                <div className="grid grid-cols-2 gap-4">
                   <ItemType icon={<Package />} label="Documents" selected={true} />
                   <ItemType icon={<Truck />} label="Medium Box" />
                   <ItemType icon={<CreditCard />} label="Small Item" />
                   <ItemType icon={<Package />} label="Large Item" />
                </div>
             </motion.div>
           )}

           {step === 3 && (
             <motion.div
               key="step3"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               className="space-y-6"
             >
                <h3 className="text-2xl font-bold">Additional Details</h3>
                <div className="space-y-4">
                   <div>
                      <label className="text-xs font-bold text-text-light uppercase tracking-widest mb-2 block px-1">Note for Rider</label>
                      <textarea 
                        placeholder="Add delivery instructions..." 
                        className="w-full p-4 bg-navy border border-border-subtle rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 text-white h-32"
                      />
                   </div>
                   <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-2xl border border-border-subtle">
                      <ShieldCheck className="w-6 h-6 text-primary" />
                      <div className="flex-1">
                        <p className="font-bold text-sm">Insure your package</p>
                        <p className="text-xs text-text-light">Add protection for only {formatPrice(200)}</p>
                      </div>
                      <input type="checkbox" className="w-5 h-5 rounded-full border-2 border-primary accent-primary" />
                   </div>
                </div>
             </motion.div>
           )}

           {step === 4 && (
             <motion.div
               key="step4"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               className="space-y-6"
             >
                <h3 className="text-2xl font-bold">Payment Method</h3>
                <div className="space-y-4">
                   <button className="w-full p-6 bg-navy rounded-3xl border-2 border-primary flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                         <div className="p-3 bg-primary rounded-xl text-white">
                            <CreditCard className="w-6 h-6" />
                         </div>
                         <div className="text-left">
                            <p className="font-bold">Wallet</p>
                            <p className="text-xs text-text-light">Balance: {formatPrice(24500)}</p>
                         </div>
                      </div>
                      <div className="w-6 h-6 rounded-full border-4 border-primary bg-primary" />
                   </button>
                   <button className="w-full p-6 bg-navy rounded-3xl border-2 border-border-subtle flex items-center justify-between opacity-50">
                      <div className="flex items-center space-x-4">
                         <div className="p-3 bg-navy-dark rounded-xl text-text-light">
                            <Package className="w-6 h-6" />
                         </div>
                         <div className="text-left">
                            <p className="font-bold">Card Payment</p>
                            <p className="text-xs text-text-light">Powered by Paystack</p>
                         </div>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-border-subtle" />
                   </button>
                </div>
             </motion.div>
           )}

           {step === 5 && (
             <motion.div
               key="step5"
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0 }}
               className="space-y-8 text-center py-10"
             >
                <div className="relative w-32 h-32 mx-auto">
                   <motion.div 
                     animate={{ rotate: 360 }}
                     transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                     className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full"
                   />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <Truck className="w-12 h-12 text-primary" />
                   </div>
                </div>
                <div>
                   <h3 className="text-2xl font-bold mb-2">Finding nearby riders</h3>
                   <p className="text-text-medium">Hang tight, we're finding the best rider for your delivery...</p>
                </div>
                <div className="p-6 bg-navy rounded-3xl border border-border-subtle space-y-4">
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-text-light">Estimated Arrival</span>
                      <span className="font-bold">8-12 mins</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-text-light">Total Price</span>
                      <span className="font-bold text-xl text-primary">{formatPrice(1500)}</span>
                   </div>
                </div>
             </motion.div>
           )}
        </AnimatePresence>

        <div className="fixed bottom-24 left-6 right-6 max-w-sm mx-auto">
           <motion.button
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.98 }}
             onClick={nextStep}
             className="w-full py-5 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center space-x-3"
           >
             <span>{step === 5 ? 'Confirm & Track' : 'Continue'}</span>
             <ArrowRight className="w-5 h-5" />
           </motion.button>
        </div>
      </div>
    </CustomerLayout>
  );
};


const ItemType = ({ icon, label, selected }: any) => (
  <button className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center space-y-3 ${
    selected ? 'border-primary bg-primary/5 text-primary' : 'border-border-subtle hover:border-text-light'
  }`}>
    <div className={`p-3 rounded-2xl ${selected ? 'bg-primary text-white' : 'bg-bg-light'}`}>
      {icon}
    </div>
    <span className="font-bold text-xs">{label}</span>
  </button>
);

export default NewOrder;
