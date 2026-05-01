import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './CustomerDashboard';
import NewOrder from './NewOrder';
import Activity from './CustomerActivity';
import Wallet from './CustomerWallet';
import Profile from './CustomerProfile';
import OrderTracking from './OrderTracking';
import PersonalInformation from './PersonalInformation';
import SavedAddresses from './SavedAddresses';

const CustomerApp = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/new-order" element={<NewOrder />} />
      <Route path="/activity" element={<Activity />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/info" element={<PersonalInformation />} />
      <Route path="/profile/addresses" element={<SavedAddresses />} />
      <Route path="/track/:id" element={<OrderTracking />} />
      <Route path="*" element={<Navigate to="/customer" />} />
    </Routes>
  );
};

export default CustomerApp;
