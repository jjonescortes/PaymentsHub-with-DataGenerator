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
    chargebacksDetailData,
    chargebackTransactionsOverTime,
    chargebackVolumeOverTime,
    paymentMethodsData,
    gatewayData,
    chargebackDetails
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function ChargebacksDetail() {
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

    const chargebackColumns = [
        { key: 'bin', label: 'BIN', sortable: true },
        { key: 'cardType', label: 'Card Type', sortable: true },
        { key: 'gateway', label: 'Gateway', sortable: true },
        {
            key: 'count',
            label: 'Count',
            sortable: true,
            render: (value) => formatNumber(value)
        },
        {
            key: 'percentage',
            label: 'Percentage',
            sortable: true,
            render: (value) => `${value.toFixed(1)}%`
        },
        {
            key: 'volume',
            label: 'Volume',
            sortable: true,
            render: (value) => `$${formatNumber(value)}`
        }
    ];

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Chargebacks"
                description="Track total chargeback count, disputed amounts, and patterns by reason code. Understanding chargeback patterns helps improve fraud prevention and dispute resolution strategies."
            />

            {/* Row 1: Chargeback Transactions */}
            <div className="stats-grid">
                <StatCard
                    label="Chargeback Transactions"
                    value={formatNumber(chargebacksDetailData.chargebackTransactions)}
                    trend={chargebacksDetailData.transactionTrend}
                    subMetric="this month"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Chargeback Transactions Over Time</h3>
                    <GoogleLineChart
                        data={chargebackTransactionsOverTime}
                        lines={[
                            { dataKey: 'transactions', color: '#ef4444', name: 'Chargeback Count' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 2: Chargeback Volume */}
            <div className="stats-grid">
                <StatCard
                    label="Chargeback Volume"
                    value={`$${formatNumber(chargebacksDetailData.chargebackVolume)}`}
                    trend={chargebacksDetailData.volumeTrend}
                    subMetric="disputed volume"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Chargeback Volume Over Time</h3>
                    <GoogleLineChart
                        data={chargebackVolumeOverTime}
                        lines={[
                            { dataKey: 'volume', color: '#f59e0b', name: 'Chargeback Volume' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 3: Chargebacks by Payment Method + Gateway */}
            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Chargebacks by Payment Method</h3>
                    <GooglePieChart
                        data={paymentMethodsData}
                        dataKey="percentage"
                        nameKey="method"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Chargebacks by Gateway</h3>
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

            {/* Row 4: Chargebacks Detail Table */}
            <div className="table-section">
                <h3 className="table-title">Chargebacks Detail</h3>
                <DataTable
                    columns={chargebackColumns}
                    data={chargebackDetails}
                />
            </div>
        </div>
    );
}
