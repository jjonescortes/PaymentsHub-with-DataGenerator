import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import HomePage from './pages/HomePage';
import BillingCountries from './pages/BillingCountries';
import SignupPayments from './pages/SignupPayments';
import RecurringPayments from './pages/RecurringPayments';
import GatewayFailover from './pages/GatewayFailover';
import PasswordProtect from './components/PasswordProtect';
import { LayoutProvider } from './context/LayoutContext';
import PaymentAuthorizationsDetail from './pages/PaymentAuthorizationsDetail';
import PaymentMethodsDetail from './pages/PaymentMethodsDetail';
import AccountUpdaterRecoveryDetail from './pages/AccountUpdaterRecoveryDetail';
import BackupGatewayRecoveryDetail from './pages/BackupGatewayRecoveryDetail';
import PaymentRetryRecoveryDetail from './pages/PaymentRetryRecoveryDetail';
import CustomerAuthenticationsDetail from './pages/CustomerAuthenticationsDetail';
import FraudBlocksDetail from './pages/FraudBlocksDetail';
import RefundsDetail from './pages/RefundsDetail';
import ChargebacksDetail from './pages/ChargebacksDetail';
import DunningRecoveryDetail from './pages/DunningRecoveryDetail';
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
      <LayoutProvider>
        <Router>
          <MainLayout filters={filters} onFilterChange={handleFilterChange}>
            <Routes>
              <Route path="/" element={<HomePage filters={filters} />} />
              <Route path="/metrics/billing-countries" element={<BillingCountries filters={filters} />} />
              <Route path="/metrics/signup-payments" element={<SignupPayments filters={filters} />} />
              <Route path="/metrics/recurring-payments" element={<RecurringPayments filters={filters} />} />
              <Route path="/metrics/gateway-failover" element={<GatewayFailover filters={filters} />} />

              {/* New Detail Pages */}
              <Route path="/payment-authorizations" element={<PaymentAuthorizationsDetail />} />
              <Route path="/payment-methods" element={<PaymentMethodsDetail />} />
              <Route path="/account-updater-recovery" element={<AccountUpdaterRecoveryDetail />} />
              <Route path="/backup-gateway-recovery" element={<BackupGatewayRecoveryDetail />} />
              <Route path="/payment-retry-recovery" element={<PaymentRetryRecoveryDetail />} />
              <Route path="/customer-authentications" element={<CustomerAuthenticationsDetail />} />
              <Route path="/dunning-recovery" element={<DunningRecoveryDetail />} />
              <Route path="/fraud-blocks" element={<FraudBlocksDetail />} />
              <Route path="/refunds-detail" element={<RefundsDetail />} />
              <Route path="/chargebacks-detail" element={<ChargebacksDetail />} />

              {/* Existing Additional Pages */}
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
      </LayoutProvider>
    </PasswordProtect>

  );
}

export default App