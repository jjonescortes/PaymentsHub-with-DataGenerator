import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import HomePage from './pages/HomePage';
import BillingCountries from './pages/BillingCountries';
import SignupPayments from './pages/SignupPayments';
import RecurringPayments from './pages/RecurringPayments';
import GatewayFailover from './pages/GatewayFailover';
import PasswordProtect from './components/PasswordProtect';
import {
  ScaChallenges,
  PaymentRetries,
  Tokenization,
  AccountUpdater,
  FraudProtection,
  Chargebacks,
  Refunds,
  RecoveredRevenue,
  RecoveredActivity
} from './pages/AdditionalPages';
import DemoHub, {
  DemoBillingCountries,
  DemoGatewayFailover,
  DemoAccountUpdater
} from './pages/DemoHub';
import ScrollToTop from './components/ScrollToTop';
import './styles/global.css';

function App() {

  return (
    <PasswordProtect>
      <Router>
        <ScrollToTop />
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/metrics/billing-countries" element={<BillingCountries />} />
            <Route path="/metrics/signup-payments" element={<SignupPayments />} />
            <Route path="/metrics/recurring-payments" element={<RecurringPayments />} />
            <Route path="/metrics/gateway-failover" element={<GatewayFailover />} />
            <Route path="/metrics/sca-challenges" element={<ScaChallenges />} />
            <Route path="/metrics/payment-retries" element={<PaymentRetries />} />
            <Route path="/metrics/tokenization" element={<Tokenization />} />
            <Route path="/metrics/account-updater" element={<AccountUpdater />} />
            <Route path="/metrics/fraud-protection" element={<FraudProtection />} />
            <Route path="/metrics/chargebacks" element={<Chargebacks />} />
            <Route path="/metrics/refunds" element={<Refunds />} />
            <Route path="/metrics/recovered-revenue" element={<RecoveredRevenue />} />
            <Route path="/metrics/recovered-activity" element={<RecoveredActivity />} />

            {/* Demo Routes */}
            <Route path="/demo" element={<DemoHub />} />
            <Route path="/demo/billing-countries" element={<DemoBillingCountries />} />
            <Route path="/demo/gateway-failover" element={<DemoGatewayFailover />} />
            <Route path="/demo/account-updater" element={<DemoAccountUpdater />} />
          </Routes>
        </MainLayout>
      </Router>
    </PasswordProtect>

  );
}

export default App