import React, { useState, useEffect } from 'react';
import { useLayoutContext } from '../context/LayoutContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import FilterBar from '../components/ui/FilterBar';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import {
    accountUpdaterRecoveryData,
    updatesOverTime,
    updateTypeDistribution,
    updatesByCardType
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function AccountUpdaterRecoveryDetail() {
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        timeRange: '30 days',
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

    const liftPercentage = (
        (accountUpdaterRecoveryData.revenueRecovered /
            (accountUpdaterRecoveryData.revenueRecovered + accountUpdaterRecoveryData.revenueAtRisk - accountUpdaterRecoveryData.revenueRecovered)) * 100
    ).toFixed(1);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>
            <PageHeader
                title="Account Updater"
                description="Track revenue recovered through automated card updates. Monitor how the Account Updater service prevents payment failures by keeping payment methods current."
            />

            {/* Row 1: Account Updater Recovery Count + Trend */}
            <div className="stats-grid">
                <StatCard
                    label="Account Updater"
                    value={formatNumber(accountUpdaterRecoveryData.successfulUpdates)}
                    trend={12.1}
                    subMetric="cards successfully updated"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Successful Updates Over Time</h3>
                    <GoogleLineChart
                        data={updatesOverTime}
                        lines={[
                            { dataKey: 'updates', color: '#10b981', name: 'Card Updates' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 2: Four Metrics */}
            <div className="stats-grid">
                <StatCard
                    label="Expired Cards"
                    value={formatNumber(accountUpdaterRecoveryData.expiredCards)}
                    subMetric="sent to account updater"
                />
                <StatCard
                    label="Revenue at Risk"
                    value={`$${formatNumber(accountUpdaterRecoveryData.revenueAtRisk)}`}
                    subMetric="from expired/updated cards"
                />
                <StatCard
                    label="Revenue Recovered"
                    value={`$${formatNumber(accountUpdaterRecoveryData.revenueRecovered)}`}
                    trend={8.2}
                    subMetric="authorized on updated cards"
                />
                <StatCard
                    label="Recovery Rate"
                    value={`${accountUpdaterRecoveryData.recoveryRate.toFixed(1)}%`}
                    trend={2.3}
                    subMetric="of revenue at risk"
                />
            </div>

            {/* Row 3: Update Type + Card Type Distribution */}
            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Update Type</h3>
                    <GooglePieChart
                        data={updateTypeDistribution}
                        dataKey="percentage"
                        nameKey="type"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Updates by Card Type</h3>
                    <GooglePieChart
                        data={updatesByCardType}
                        dataKey="percentage"
                        nameKey="cardType"
                        height={300}
                    />
                </div>
            </div>
        </div>
    );
}
