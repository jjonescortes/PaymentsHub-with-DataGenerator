import React, { useState, useEffect } from 'react';
import { useLayoutContext } from '../context/LayoutContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import FilterBar from '../components/ui/FilterBar';
import GooglePieChart from '../components/charts/GooglePieChart';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import DataTable from '../components/ui/DataTable';
import {
    paymentMethodsData,
    paymentMethodSuccessRates,
    cardBinSuccessRates
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import './DetailPage.css';

export default function PaymentMethodsDetail() {
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        timeRange: '30 days',
        country: 'All',
        gateway: 'All'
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

    const methodColumns = [
        { key: 'method', label: 'Payment Method', sortable: true },
        {
            key: 'volume',
            label: 'Volume',
            sortable: true,
            render: (value) => `$${formatNumber(value)}`
        },
        {
            key: 'transactions',
            label: 'Transactions',
            sortable: true,
            render: (value) => formatNumber(value)
        },
        {
            key: 'percentage',
            label: 'Share',
            sortable: true,
            render: (value) => `${value}%`
        }
    ];

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Payment Methods"
                description="Analyze performance and usage across different payment methods. Track volume, transaction counts, and authorization success rates."
            />

            {/* Row 1: Distribution & Success Rates */}
            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Global Share by Volume</h3>
                    <GooglePieChart
                        data={paymentMethodsData}
                        dataKey="percentage"
                        nameKey="method"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Success Rate by Method</h3>
                    <GoogleBarChart
                        data={paymentMethodSuccessRates}
                        dataKey="authRate"
                        xKey="method"
                        color="#6C43E0"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>

            {/* Row 2: Card Bin Performance */}
            <div className="chart-section">
                <h3 className="chart-title">Card BIN Performance</h3>
                <div style={{ overflowX: 'auto' }}>
                    <GoogleBarChart
                        data={cardBinSuccessRates}
                        dataKey="authRate"
                        xKey="bin"
                        color="#10b981"
                        height={300}
                        layout="horizontal"
                    />
                </div>
            </div>

            {/* Row 3: Details Table */}
            <div className="table-section">
                <h3 className="table-title">Payment Method Details</h3>
                <DataTable
                    columns={methodColumns}
                    data={paymentMethodsData}
                />
            </div>
        </div>
    );
}
