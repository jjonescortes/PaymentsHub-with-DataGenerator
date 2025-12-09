import React, { useState, useEffect } from 'react';
import { useLayoutContext } from '../context/LayoutContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import FilterBar from '../components/ui/FilterBar';
import DataTable from '../components/ui/DataTable';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function BackupGatewayRecoveryDetail() {
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        timeRange: '30 days'
    });

    const handleFilterChange = (filterName, value) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const filterConfig = [
        {
            name: 'timeRange',
            label: 'Date',
            options: ['7 days', '30 days', '90 days', '1 year']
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

    // Mock data for Fail-over Gateway Recovery
    const totalIncidentTime = {
        days: 0,
        hours: 18,
        minutes: 45
    };

    const incidentsOverTime = Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        minutes: Math.floor(Math.random() * 120)
    }));

    const impactedTransactions = 12456;
    const impactedTransactionsOverTime = Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: Math.floor(300 + Math.random() * 800)
    }));

    const failoverTransactions = 7473;
    const atRisk = 24567000;
    const recovered = 14741000;
    const recoveryRate = ((recovered / atRisk) * 100).toFixed(1);

    // Incident Detail Table Data
    const incidentDetails = [
        {
            impactedGateway: 'Stripe',
            incidentType: 'Unavailable',
            startTime: '2025-01-05 14:23:15',
            duration: '2h 15m',
            failoverGateway: 'Adyen',
            impactedTransactions: 3245,
            failoverTransactions: 1947,
            authorizedTransactions: 1947,
            recoveredVolume: 3894000
        },
        {
            impactedGateway: 'Adyen',
            incidentType: 'Degraded',
            startTime: '2025-01-03 09:45:30',
            duration: '4h 30m',
            failoverGateway: 'Braintree',
            impactedTransactions: 5678,
            failoverTransactions: 3407,
            authorizedTransactions: 3407,
            recoveredVolume: 6814000
        },
        {
            impactedGateway: 'Braintree',
            incidentType: 'Unavailable',
            startTime: '2024-12-28 18:12:45',
            duration: '1h 45m',
            failoverGateway: 'Stripe',
            impactedTransactions: 1823,
            failoverTransactions: 1094,
            authorizedTransactions: 1094,
            recoveredVolume: 2188000
        },
        {
            impactedGateway: 'Stripe',
            incidentType: 'Degraded',
            startTime: '2024-12-22 11:30:00',
            duration: '3h 00m',
            failoverGateway: 'PayPal',
            impactedTransactions: 1710,
            failoverTransactions: 1025,
            authorizedTransactions: 1025,
            recoveredVolume: 2050000
        }
    ];

    const incidentColumns = [
        { key: 'impactedGateway', label: 'Impacted Gateway', sortable: true },
        { key: 'incidentType', label: 'Incident Type', sortable: true },
        { key: 'startTime', label: 'Start Time (UTC)', sortable: true },
        { key: 'duration', label: 'Duration', sortable: true },
        { key: 'failoverGateway', label: 'Fail-over Gateway', sortable: true },
        {
            key: 'impactedTransactions',
            label: 'Impacted Transactions',
            sortable: true,
            render: (value) => formatNumber(value)
        },
        {
            key: 'failoverTransactions',
            label: 'Fail-over Transactions',
            sortable: true,
            render: (value) => formatNumber(value)
        },
        {
            key: 'authorizedTransactions',
            label: 'Authorized Transactions',
            sortable: true,
            render: (value) => formatNumber(value)
        },
        {
            key: 'recoveredVolume',
            label: 'Recovered Volume',
            sortable: true,
            render: (value) => `$${formatNumber(value)}`
        }
    ];

    const formatIncidentTime = () => {
        const parts = [];
        if (totalIncidentTime.days > 0) parts.push(`${totalIncidentTime.days} day${totalIncidentTime.days !== 1 ? 's' : ''}`);
        if (totalIncidentTime.hours > 0) parts.push(`${totalIncidentTime.hours} hour${totalIncidentTime.hours !== 1 ? 's' : ''}`);
        if (totalIncidentTime.minutes > 0) parts.push(`${totalIncidentTime.minutes} minute${totalIncidentTime.minutes !== 1 ? 's' : ''}`);
        return parts.join(', ');
    };

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Fail-over Gateway Recovery"
                description="Monitor revenue recovered through fail-over gateway incidents. Track how backup gateways help recover transactions during primary gateway outages."
            />

            {/* Row 1: Total Incident Time + Incidents Over Time */}
            <div className="stats-grid">
                <StatCard
                    label="Total Incident Time"
                    value={formatIncidentTime()}
                    subMetric="sum of all outage incident time"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Incidents Over Time</h3>
                    <GoogleLineChart
                        data={incidentsOverTime}
                        lines={[
                            { dataKey: 'minutes', color: '#ef4444', name: 'Incident Time (min)' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 2: Impacted Transactions + Impacted Transactions Over Time */}
            <div className="stats-grid">
                <StatCard
                    label="Impacted Transactions"
                    value={formatNumber(impactedTransactions)}
                    subMetric="failed to process on primary gateway"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Impacted Transactions Over Time</h3>
                    <GoogleLineChart
                        data={impactedTransactionsOverTime}
                        lines={[
                            { dataKey: 'count', color: '#f59e0b', name: 'Impacted Transactions' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 3: Four Metrics */}
            <div className="stats-grid">
                <StatCard
                    label="Fail-over Transactions"
                    value={formatNumber(failoverTransactions)}
                    subMetric="processed successfully on fail-over gateway"
                />
                <StatCard
                    label="At Risk"
                    value={`$${formatNumber(atRisk)}`}
                    subMetric="all transactions failed on primary"
                />
                <StatCard
                    label="Recovered"
                    value={`$${formatNumber(recovered)}`}
                    trend={6.8}
                    subMetric="authorized on fail-over gateway"
                />
                <StatCard
                    label="Recovery Rate"
                    value={`${recoveryRate}%`}
                    trend={1.5}
                    subMetric="of revenue at risk"
                />
            </div>

            {/* Row 4: Incident Detail Table */}
            <div className="table-section">
                <h3 className="table-title">Incident Detail</h3>
                <DataTable
                    columns={incidentColumns}
                    data={incidentDetails}
                />
            </div>
        </div>
    );
}
