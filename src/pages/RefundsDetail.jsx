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
    refundsDetailData,
    refundTransactionsOverTime,
    refundVolumeOverTime,
    paymentMethodsData,
    gatewayData
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function RefundsDetail() {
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
                title="Refunds"
                description="Track refund count, total refund amount, and average refund value by reason. Monitor refund trends to identify product issues and opportunities to reduce refund rates."
            />

            {/* Row 1: Refund Transactions */}
            <div className="stats-grid">
                <StatCard
                    label="Refund Transactions"
                    value={formatNumber(refundsDetailData.refundTransactions)}
                    trend={refundsDetailData.transactionTrend}
                    subMetric="this month"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Refund Transactions Over Time</h3>
                    <GoogleLineChart
                        data={refundTransactionsOverTime}
                        lines={[
                            { dataKey: 'transactions', color: '#6C43E0', name: 'Refund Count' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 2: Refund Volume */}
            <div className="stats-grid">
                <StatCard
                    label="Refund Volume"
                    value={`$${formatNumber(refundsDetailData.refundVolume)}`}
                    trend={refundsDetailData.volumeTrend}
                    subMetric="total refunded"
                />
                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Refund Volume Over Time</h3>
                    <GoogleLineChart
                        data={refundVolumeOverTime}
                        lines={[
                            { dataKey: 'volume', color: '#f59e0b', name: 'Refund Volume' }
                        ]}
                        xKey="date"
                        height={280}
                    />
                </div>
            </div>

            {/* Row 3: Refunds by Payment Method + Gateway */}
            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Refunds by Payment Method</h3>
                    <GooglePieChart
                        data={paymentMethodsData}
                        dataKey="percentage"
                        nameKey="method"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Refunds by Gateway</h3>
                    <GoogleBarChart
                        data={gatewayData}
                        dataKey="incidents"
                        xKey="name"
                        color="#f59e0b"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>
        </div>
    );
}
