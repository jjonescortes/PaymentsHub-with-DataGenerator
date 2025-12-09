import React, { useState, useEffect } from 'react';
import { useLayoutContext } from '../context/LayoutContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import FilterBar from '../components/ui/FilterBar';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import {
    fraudBlocksData,
    fraudTrendData,
    avgRiskScoreOverTime,
    paymentMethodsData,
    gatewayData
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function FraudBlocksDetail() {
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        timeRange: '30 days',
        country: 'All',
        gateway: 'All',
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
            name: 'gateway',
            label: 'Gateway',
            options: ['All', 'Stripe', 'Adyen', 'Braintree', 'PayPal']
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
                title="Fraud Blocks"
                description="Monitor blocked transaction count, blocked volume, and risk scores. Track fraud protection effectiveness while balancing security with customer experience."
            />

            {/* Row 1: Fraud Blocks */}
            <div className="stats-grid">
                <StatCard
                    label="Fraud Blocks"
                    value={formatNumber(fraudBlocksData.blockedTransactions)}
                    trend={fraudBlocksData.trend}
                    subMetric="fraudulent attempts blocked"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Fraud Blocks Over Time</h3>
                    <GoogleLineChart
                        data={fraudTrendData}
                        lines={[
                            { dataKey: 'blockedCount', color: '#ef4444', name: 'Blocked Transactions' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 2: Average Risk Score */}
            <div className="stats-grid">
                <StatCard
                    label="Average Risk Score"
                    value={fraudBlocksData.avgRiskScore.toFixed(1)}
                    trend={fraudBlocksData.riskScoreTrend}
                    subMetric="out of 100 for blocked transactions"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Average Risk Score Over Time</h3>
                    <GoogleLineChart
                        data={avgRiskScoreOverTime}
                        lines={[
                            { dataKey: 'avgScore', color: '#f59e0b', name: 'Avg Risk Score' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 3: Fraud by Payment Method + Gateway */}
            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Fraud by Payment Method</h3>
                    <GooglePieChart
                        data={paymentMethodsData}
                        dataKey="percentage"
                        nameKey="method"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Fraud by Gateway</h3>
                    <GoogleBarChart
                        data={gatewayData}
                        dataKey="incidents"
                        xKey="name"
                        color="#ef4444"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>
        </div>
    );
}
