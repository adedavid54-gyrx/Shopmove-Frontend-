import React from 'react';
import { motion } from 'framer-motion';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Plus, ChevronRight, CreditCard } from 'lucide-react';
import CustomerLayout from './layout/CustomerLayout';
import { formatPrice } from '../../lib/utils';

export default function CustomerWallet() {
  return (
    <CustomerLayout>
      <div className="p-6 space-y-8">
        <h1 className="text-2xl font-bold">My Wallet</h1>

        {/* Balance Card */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-primary p-8 rounded-[32px] text-white shadow-2xl shadow-primary/30 relative overflow-hidden"
        >
          <div className="relative z-10">
            <p className="text-white/60 text-sm font-medium mb-1">Available Balance</p>
            <h2 className="text-4xl font-bold mb-8">{formatPrice(24500)}</h2>
            <div className="flex space-x-3">
              <button className="flex-1 bg-white text-primary py-3 rounded-xl font-bold text-sm flex items-center justify-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Top Up</span>
              </button>
              <button className="flex-1 bg-white/20 hover:bg-white/30 transition-colors py-3 rounded-xl font-bold text-sm flex items-center justify-center">
                Send
              </button>
            </div>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </motion.div>

        {/* Payment Methods */}
        <section>
          <h3 className="font-bold mb-4">Payment Methods</h3>
          <div className="p-4 bg-navy rounded-2xl border border-border-subtle flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-orange-500 rounded-lg text-white">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold">Mastercard •••• 4242</p>
                <p className="text-xs text-text-light">Expires 12/26</p>
              </div>
            </div>
            <button className="text-primary text-xs font-bold">Edit</button>
          </div>
        </section>

        {/* Recent Transactions */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Recent Transactions</h3>
            <button className="text-primary text-xs font-bold">See all</button>
          </div>
          <div className="space-y-4">
             <TransactionItem 
               type="debit" 
               label="Delivery SM-1042" 
               date="2 hours ago" 
               amount={1500} 
             />
             <TransactionItem 
               type="credit" 
               label="Wallet Topup" 
               date="Yesterday" 
               amount={10000} 
             />
          </div>
        </section>
      </div>
    </CustomerLayout>
  );
}

const TransactionItem = ({ type, label, date, amount }: any) => (
  <div className="flex items-center justify-between p-2">
    <div className="flex items-center space-x-4">
      <div className={`p-3 rounded-xl ${type === 'credit' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
        {type === 'credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
      </div>
      <div>
        <h4 className="text-sm font-bold">{label}</h4>
        <p className="text-xs text-text-light">{date}</p>
      </div>
    </div>
    <div className={`font-bold ${type === 'credit' ? 'text-success' : 'text-white'}`}>
      {type === 'credit' ? '+' : '-'}{formatPrice(amount)}
    </div>
  </div>
);
