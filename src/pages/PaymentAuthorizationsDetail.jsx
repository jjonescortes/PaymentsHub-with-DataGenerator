import React, { useState, useMemo, useEffect } from 'react';
import { useLayoutContext } from '../context/LayoutContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import FilterBar from '../components/ui/FilterBar';
import DataTable from '../components/ui/DataTable';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import {
    paymentAuthData,
    authRateOverTime,
    paymentMethodsData,
    paymentMethodSuccessRates,
    gatewaySuccessRates,
    cardBinSuccessRates,
    paymentDeclineReasons
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function PaymentAuthorizationsDetail() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Get transaction type from URL or default to 'all'
    const transactionTypeFromUrl = searchParams.get('type') || 'all';

    const [filters, setFilters] = useState({
        timeRange: '30 days',
        country: 'All',
        gateway: 'All',
        paymentMethod: 'All',
        transactionType: transactionTypeFromUrl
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
        },
        {
            name: 'transactionType',
            label: 'Transaction Type',
            options: ['all', 'signup', 'recurring']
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

    // Determine which data to show based on transaction type
    const currentAuthData = useMemo(() => {
        switch (filters.transactionType) {
            case 'signup':
                return paymentAuthData.signUp;
            case 'recurring':
                return paymentAuthData.recurring;
            default:
                return paymentAuthData.overall;
        }
    }, [filters.transactionType]);

    const declineColumns = [
        { key: 'reason', label: 'Reason', sortable: true },
        { key: 'type', label: 'Type', sortable: true },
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
                title="Payment Authorizations"
                description="Comprehensive view of payment authorization rates across all transaction types, payment methods, and gateways. Monitor success rates and decline patterns to optimize payment processing."
            />

            {/* Row 1: Authorization Rate + Trend */}
            <div className="stats-grid">
                <StatCard
                    label="Authorization Rate"
                    value={`${currentAuthData.authRate.toFixed(1)}%`}
                    trend={currentAuthData.trend}
                    subMetric={`vs ${currentAuthData.previousRate.toFixed(1)}% prior period`}
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Authorization Rate Over Time</h3>
                    <GoogleLineChart
                        data={authRateOverTime}
                        lines={[
                            { dataKey: 'value', color: '#6C43E0', name: 'Auth Rate %' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 2: Payment Method Distribution + Gateway Success Rates */}
            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Payment Method Distribution</h3>
                    <GooglePieChart
                        data={paymentMethodsData}
                        dataKey="percentage"
                        nameKey="method"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Gateway Success Rates</h3>
                    <GoogleBarChart
                        data={gatewaySuccessRates}
                        dataKey="authRate"
                        xKey="gateway"
                        color="#10b981"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>

            {/* Row 3: Payment Method Success + Card BIN Success */}
            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Payment Method Success Rates</h3>
                    <GoogleBarChart
                        data={paymentMethodSuccessRates}
                        dataKey="authRate"
                        xKey="method"
                        color="#6C43E0"
                        height={300}
                        layout="vertical"
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Card BIN Success Rates</h3>
                    <div style={{ overflowX: 'auto' }}>
                        <GoogleBarChart
                            data={cardBinSuccessRates}
                            dataKey="authRate"
                            xKey="bin"
                            color="#f59e0b"
                            height={300}
                            layout="horizontal"
                        />
                    </div>
                </div>
            </div>

            {/* Row 4: Payment Decline Reasons Table */}
            <div className="table-section">
                <h3 className="table-title">Payment Decline Reasons</h3>
                <DataTable
                    columns={declineColumns}
                    data={paymentDeclineReasons}
                />
            </div>
        </div>
    );
}
