import React, { useState, useEffect } from 'react';
import { useLayoutContext } from '../context/LayoutContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import FilterBar from '../components/ui/FilterBar';
import DataTable from '../components/ui/DataTable';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import {
    customerAuthData,
    authChallengesOverTime,
    authCompletionsOverTime,
    authChallengeDistribution,
    authSuccessRates,
    authenticationDetails
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function CustomerAuthenticationsDetail() {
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

    const authDetailsColumns = [
        { key: 'authType', label: 'Authorization Type', sortable: true },
        { key: 'gateway', label: 'Gateway', sortable: true },
        { key: 'authProvider', label: 'Auth Provider', sortable: true },
        {
            key: 'challenges',
            label: 'Challenges',
            sortable: true,
            render: (value) => formatNumber(value)
        },
        {
            key: 'completions',
            label: 'Completions',
            sortable: true,
            render: (value) => formatNumber(value)
        },
        {
            key: 'successRate',
            label: 'Success Rate',
            sortable: true,
            render: (value) => `${value.toFixed(1)}%`
        }
    ];

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Customer Authentications"
                description="Track Strong Customer Authentication (SCA) challenges and completion rates across payment methods. Monitor how authentication requirements impact customer experience and payment success."
            />

            {/* Row 1: Authentication Challenges */}
            <div className="stats-grid">
                <StatCard
                    label="Authentication Challenges"
                    value={formatNumber(customerAuthData.challenges)}
                    trend={customerAuthData.challengeTrend}
                    subMetric="soft declines requiring action"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Authentication Challenges Over Time</h3>
                    <GoogleLineChart
                        data={authChallengesOverTime}
                        lines={[
                            { dataKey: 'challenges', color: '#f59e0b', name: 'Challenges' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 2: Authentication Completions */}
            <div className="stats-grid">
                <StatCard
                    label="Authentication Completions"
                    value={formatNumber(customerAuthData.completions)}
                    trend={customerAuthData.completionTrend}
                    subMetric="authorizations with auth token"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Authentication Completions Over Time</h3>
                    <GoogleLineChart
                        data={authCompletionsOverTime}
                        lines={[
                            { dataKey: 'completions', color: '#10b981', name: 'Completions' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 3: Distribution + Success Rates */}
            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Authentication Challenge Distribution</h3>
                    <GooglePieChart
                        data={authChallengeDistribution}
                        dataKey="percentage"
                        nameKey="method"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Authentication Success Rates</h3>
                    <GoogleBarChart
                        data={authSuccessRates}
                        dataKey="successRate"
                        xKey="method"
                        color="#6C43E0"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>

            {/* Row 4: Authentication Details Table */}
            <div className="table-section">
                <h3 className="table-title">Authentication Details</h3>
                <DataTable
                    columns={authDetailsColumns}
                    data={authenticationDetails}
                />
            </div>
        </div>
    );
}
