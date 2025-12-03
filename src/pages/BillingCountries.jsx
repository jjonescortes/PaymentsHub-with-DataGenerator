import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import GoogleGeoChart from '../components/charts/GoogleGeoChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import { countriesData, paymentMethodsData, gatewayData, countryTransactions } from '../data/mockData';
import FilterBar from '../components/ui/FilterBar';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { filterByCountry, calculateMetrics } from '../utils/filterData';
import './DetailPage.css';

export default function BillingCountries({ customData }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const urlCountry = searchParams.get('country');

    // Local filter state
    const [filters, setFilters] = useState({
        timeRange: '30 days',
        country: urlCountry || 'All Countries',
    });

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    // Filter configuration for this page
    const filterConfig = [
        {
            name: 'timeRange',
            label: 'Time Range',
            options: ['7 days', '30 days', '90 days', '1 year']
        },
        {
            name: 'country',
            label: 'Country',
            options: ['All Countries', 'United States', 'United Kingdom', 'Germany', 'France', 'Canada', 'Australia', 'Japan']
        }
    ];

    // Prioritize URL param, then local filter
    const activeCountryFilter = urlCountry || filters.country;

    const dataToUse = customData?.countriesData || countriesData;

    const filteredCountries = useMemo(() => {
        return filterByCountry(dataToUse, activeCountryFilter);
    }, [activeCountryFilter, dataToUse]);

    const metrics = useMemo(() => {
        return calculateMetrics(filteredCountries);
    }, [filteredCountries]);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Billing Countries"
                description="Geographic distribution of payments. Analyze performance across different regions to identify growth opportunities and regional payment issues."
            />

            <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                config={filterConfig}
            />

            {activeCountryFilter !== 'All Countries' && (
                <div className="active-filter-banner">
                    <span className="filter-banner-label">Viewing data for:</span>
                    <Badge variant="primary" size="md">{activeCountryFilter}</Badge>
                    <button
                        className="filter-clear-button"
                        onClick={() => navigate('/metrics/billing-countries')}
                    >
                        View All Countries
                    </button>
                </div>
            )}

            <div className="stats-grid">
                <StatCard
                    label="Total Volume"
                    value={formatCurrency(metrics.totalVolume, true)}
                    trend={5.4}
                    subMetric="processed volume"
                />
                <StatCard
                    label="Transactions"
                    value={formatNumber(metrics.totalTransactions)}
                    trend={3.2}
                    subMetric="total count"
                />
                <StatCard
                    label="Avg Auth Rate"
                    value={`${metrics.avgAuthRate.toFixed(1)}%`}
                    trend={0.8}
                    subMetric="global average"
                />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Geographic Distribution</h3>
                <p className="chart-subtitle">Click on a country to view detailed metrics</p>
                <div style={{ height: '500px' }}>
                    <GoogleGeoChart countriesData={filteredCountries} height={500} />
                </div>
            </div>

            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Payment Method Distribution</h3>
                    <GooglePieChart data={paymentMethodsData} dataKey="percentage" nameKey="method" height={300} />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Gateway Success Rates</h3>
                    <GoogleBarChart
                        data={gatewayData}
                        dataKey="successRate"
                        xKey="name"
                        color="#3b82f6"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>

            <div className="table-section">
                <h3 className="table-title">Country Performance</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Country</th>
                                <th>Code</th>
                                <th>Volume</th>
                                <th>Transactions</th>
                                <th>Auth Rate</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCountries.map((country) => (
                                <tr key={country.code}>
                                    <td className="font-medium">{country.name}</td>
                                    <td>{country.code}</td>
                                    <td>{formatCurrency(country.volume)}</td>
                                    <td>{formatNumber(country.transactions)}</td>
                                    <td>{country.authRate.toFixed(1)}%</td>
                                    <td>
                                        <Badge
                                            variant={country.status === 'Healthy' ? 'success' : 'warning'}
                                            size="sm"
                                        >
                                            {country.status}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {activeCountryFilter !== 'All Countries' && (
                <div className="table-section" style={{ marginTop: '2rem' }}>
                    <h3 className="table-title">Recent Transactions - {activeCountryFilter}</h3>
                    <CountryTransactionsTable countryName={activeCountryFilter} />
                </div>
            )}
        </div>
    );
}

function CountryTransactionsTable({ countryName }) {
    // Find country code
    const country = countriesData.find(c => c.name === countryName);
    const countryCode = country ? country.code : null;

    const transactions = React.useMemo(() => {
        if (!countryCode) return [];
        return countryTransactions.filter(t => t.countryCode === countryCode);
    }, [countryCode]);

    if (transactions.length === 0) {
        return <div className="empty-state">No recent transactions found for this region.</div>;
    }

    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Transaction ID</th>
                        <th>Date</th>
                        <th>Method</th>
                        <th>Gateway</th>
                        <th>Amount</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((txn) => (
                        <tr key={txn.id}>
                            <td className="font-medium">{txn.id}</td>
                            <td>{txn.date}</td>
                            <td>{txn.method}</td>
                            <td>{txn.gateway}</td>
                            <td>{txn.amount} {txn.currency}</td>
                            <td>
                                <Badge
                                    variant={txn.status === 'Authorized' ? 'success' : txn.status === 'Declined' ? 'danger' : 'warning'}
                                    size="sm"
                                >
                                    {txn.status}
                                </Badge>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
