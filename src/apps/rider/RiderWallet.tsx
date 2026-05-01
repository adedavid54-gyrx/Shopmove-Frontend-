import React from 'react';
import { motion } from 'framer-motion';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Plus, ChevronRight, CreditCard, Banknote } from 'lucide-react';
import RiderLayout from './layout/RiderLayout';
import { formatPrice } from '../../lib/utils';

export default function RiderWallet() {
  return (
    <RiderLayout>
      <div className="space-y-8">
        <h1 className="text-2xl font-bold">Earnings & Wallet</h1>

        {/* Balance Card */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-navy p-8 rounded-[32px] text-white border border-border-subtle relative overflow-hidden"
        >
          <div className="relative z-10">
            <p className="text-text-light text-sm font-medium mb-1">Available for Payout</p>
            <h2 className="text-4xl font-bold mb-8">{formatPrice(65400)}</h2>
            <div className="flex space-x-3">
              <button className="flex-1 bg-primary text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center space-x-2">
                <Banknote className="w-4 h-4" />
                <span>Withdraw</span>
              </button>
            </div>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-navy rounded-2xl border border-border-subtle">
            <p className="text-[10px] text-text-light font-bold uppercase tracking-wider mb-1">Weekly Earnings</p>
            <h4 className="text-xl font-bold">{formatPrice(124000)}</h4>
          </div>
          <div className="p-4 bg-navy rounded-2xl border border-border-subtle">
            <p className="text-[10px] text-text-light font-bold uppercase tracking-wider mb-1">Monthly Earnings</p>
            <h4 className="text-xl font-bold">{formatPrice(482000)}</h4>
          </div>
        </div>

        {/* Recent Transactions */}
        <section>
          <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="font-bold">Recent Payouts</h3>
            <button className="text-primary text-xs font-bold">See all</button>
          </div>
          <div className="space-y-4">
             <TransactionItem 
               type="payout" 
               label="Bank Transfer Successful" 
               date="2 days ago" 
               amount={45000} 
             />
             <TransactionItem 
               type="payout" 
               label="Bank Transfer Successful" 
               date="1 week ago" 
               amount={38000} 
             />
          </div>
        </section>
      </div>
    </RiderLayout>
  );
}

const TransactionItem = ({ type, label, date, amount }: any) => (
  <div className="flex items-center justify-between p-4 bg-navy rounded-2xl border border-border-subtle">
    <div className="flex items-center space-x-4">
      <div className="p-3 rounded-xl bg-primary/10 text-primary">
        <ArrowUpRight className="w-5 h-5" />
      </div>
      <div>
        <h4 className="text-sm font-bold">{label}</h4>
        <p className="text-[10px] text-text-light font-bold uppercase tracking-widest">{date}</p>
      </div>
    </div>
    <div className="font-bold text-sm">
      -{formatPrice(amount)}
    </div>
  </div>
);
