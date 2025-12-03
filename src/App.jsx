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
  AccountUpdaterRecovery,
  IntelligentRetriesRecovery
} from './pages/AdditionalPages';
import './styles/global.css';

function App() {
  const [filters, setFilters] = useState({
    timeRange: '30 days',
    country: 'All Countries',
    gateway: 'Any',
    paymentType: 'All Types',
  });

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value,
    }));
  };

  return (
    <PasswordProtect>
      <Router>
        <MainLayout filters={filters} onFilterChange={handleFilterChange}>
          <Routes>
            <Route path="/" element={<HomePage filters={filters} />} />
            <Route path="/metrics/billing-countries" element={<BillingCountries filters={filters} />} />
            <Route path="/metrics/signup-payments" element={<SignupPayments filters={filters} />} />
            <Route path="/metrics/recurring-payments" element={<RecurringPayments filters={filters} />} />
            <Route path="/metrics/gateway-failover" element={<GatewayFailover filters={filters} />} />
            <Route path="/metrics/sca-challenges" element={<ScaChallenges filters={filters} />} />
            <Route path="/metrics/payment-retries" element={<PaymentRetries filters={filters} />} />
            <Route path="/metrics/tokenization" element={<Tokenization filters={filters} />} />
            <Route path="/metrics/account-updater" element={<AccountUpdater filters={filters} />} />
            <Route path="/metrics/fraud-protection" element={<FraudProtection filters={filters} />} />
            <Route path="/metrics/chargebacks" element={<Chargebacks filters={filters} />} />
            <Route path="/metrics/refunds" element={<Refunds filters={filters} />} />
            <Route path="/metrics/recovered-revenue" element={<RecoveredRevenue filters={filters} />} />
            <Route path="/metrics/recovery/account-updater" element={<AccountUpdaterRecovery filters={filters} />} />
            <Route path="/metrics/recovery/intelligent-retries" element={<IntelligentRetriesRecovery filters={filters} />} />
          </Routes>
        </MainLayout>
      </Router>
    </PasswordProtect>

  );
}

export default App