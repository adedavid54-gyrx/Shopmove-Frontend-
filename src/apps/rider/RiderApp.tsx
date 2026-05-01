import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './RiderDashboard';
import History from './RiderHistory';
import Wallet from './RiderWallet';
import Settings from './RiderSettings';

const RiderApp = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/history" element={<History />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<Navigate to="/rider" />} />
    </Routes>
  );
};

export default RiderApp;
