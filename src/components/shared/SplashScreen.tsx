import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [letters, setLetters] = useState<string[]>([]);
  const brandName = "SHOPMOVE";

  useEffect(() => {
    let currentLetters: string[] = [];
    brandName.split('').forEach((char, index) => {
      setTimeout(() => {
        currentLetters = [...currentLetters, char];
        setLetters(currentLetters);
      }, index * 100);
    });

    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-navy text-white"
    >
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 12, stiffness: 200 }}
        className="mb-8"
      >
        <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center shadow-2xl">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-4xl font-bold"
          >
            S
          </motion.div>
        </div>
      </motion.div>

      <div className="flex space-x-1">
        {letters.map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold tracking-widest"
          >
            {char}
          </motion.span>
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 0.2,
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
        }}
        className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"
        style={{
          backgroundSize: "400% 400%",
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
};
