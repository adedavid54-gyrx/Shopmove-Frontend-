import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './BusinessDashboard';
import ActiveOrders from './BusinessActive';

const BusinessApp = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/active" element={<ActiveOrders />} />
      <Route path="/history" element={<div className="p-8 text-center text-white"><h2 className="text-3xl font-bold">Coming Soon</h2><p className="text-text-medium mt-4">Order history is being migrated.</p></div>} />
      <Route path="*" element={<Navigate to="/business" />} />
    </Routes>
  );
};

export default BusinessApp;
