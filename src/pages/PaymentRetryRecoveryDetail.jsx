import React, { useState, useEffect } from 'react';
import { useLayoutContext } from '../context/LayoutContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import FilterBar from '../components/ui/FilterBar';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import {
    paymentRetryRecoveryData,
    retrySuccessOverTime,
    retryAuthRateByAttempt
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function PaymentRetryRecoveryDetail() {
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        timeRange: '30 days',
        country: 'All',
        paymentMethod: 'All'
    });

    const handleFilterChange = (filterName, value) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const filterConfig = [
        {
            name: 'timeRange',
            label: 'Date Range',
            options: ['7 days', '30 days', '90 days', '1 year']
        },
        {
            name: 'country',
            label: 'Country',
            options: ['All', 'United States', 'United Kingdom', 'Germany', 'France']
        },
        {
            name: 'paymentMethod',
            label: 'Payment Method',
            options: ['All', 'Credit Card', 'Debit Card', 'PayPal', 'Apple Pay']
        }
    ];

    const { setTopBarContent } = useLayoutContext();

    // Hoist filters to top navigation
    useEffect(() => {
        setTopBarContent(
            <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                config={filterConfig}
            />
        );

        return () => setTopBarContent(null);
    }, [filters, setTopBarContent]);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Payment Retry Recovery"
                description="Monitor revenue recovered through intelligent retry strategies. Track how optimized retry logic helps recover initially failed payments."
            />

            {/* Row 1: Successful Transactions + Trend */}
            <div className="stats-grid">
                <StatCard
                    label="Successful Transactions"
                    value={formatNumber(paymentRetryRecoveryData.successfulTransactions)}
                    trend={8.5}
                    subMetric="recovered via retries"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Payment Retry Successful Transactions Over Time</h3>
                    <GoogleLineChart
                        data={retrySuccessOverTime}
                        lines={[
                            { dataKey: 'successful', color: '#10b981', name: 'Successful Retries' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 2: Four Metrics */}
            <div className="stats-grid">
                <StatCard
                    label="Attempted Transactions"
                    value={formatNumber(paymentRetryRecoveryData.attemptedTransactions)}
                    subMetric="retried at least once"
                />
                <StatCard
                    label="Revenue at Risk"
                    value={`$${formatNumber(paymentRetryRecoveryData.revenueAtRisk)}`}
                    subMetric="from declined transactions"
                />
                <StatCard
                    label="Revenue Recovered"
                    value={`$${formatNumber(paymentRetryRecoveryData.revenueRecovered)}`}
                    trend={8.5}
                    subMetric="authorized on retry"
                />
                <StatCard
                    label="Recovery Rate"
                    value={`${paymentRetryRecoveryData.recoveryRate.toFixed(1)}%`}
                    trend={3.8}
                    subMetric="of revenue at risk"
                />
            </div>

            {/* Row 3: Authorization Rate by Retry Attempt */}
            <div className="chart-section">
                <h3 className="chart-title">Authorization Rate by Retry Attempt</h3>
                <GoogleBarChart
                    data={retryAuthRateByAttempt}
                    dataKey="authRate"
                    xKey="attempt"
                    color="#6C43E0"
                    height={350}
                    layout="vertical"
                />
            </div>
        </div>
    );
}
