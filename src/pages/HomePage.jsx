import React, { useMemo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpDown, ArrowUp, ArrowDown, TrendingUp, UserCheck, RefreshCw } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import Card from '../components/ui/Card';
import GoogleGeoChart from '../components/charts/GoogleGeoChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import FilterBar from '../components/ui/FilterBar';
import {
    countriesData,
    paymentAuthData,
    accountUpdaterRecoveryData,
    paymentMethodsData
} from '../data/mockData';
import {
    filterByCountry,
    adjustMetrics,
    filterPaymentMethods
} from '../utils/filterData';
import { formatNumber } from '../utils/formatters';
import './HomePage.css';

export default function HomePage({ filters }) {
    const navigate = useNavigate();
    const [sortBy, setSortBy] = useState('volume');
    const [sortOrder, setSortOrder] = useState('desc');

    // Countries for map - Apply specific country filter
    const filteredCountries = useMemo(() => {
        // map 'All' to 'All Countries' format if needed or handle in util
        const countryFilter = filters?.country === 'All' ? 'All Countries' : filters?.country;
        return filterByCountry(countriesData, countryFilter);
    }, [filters?.country]);

    // Adjusted Payment Auth Data based on simulated volume filters
    const displayedPaymentAuthData = useMemo(() => {
        return adjustMetrics(paymentAuthData, filters);
    }, [filters]);

    // Adjusted Account Updater Data
    const displayedAccountUpdaterData = useMemo(() => {
        return adjustMetrics(accountUpdaterRecoveryData, filters);
    }, [filters]);

    // Filtered Payment Methods for Pie Chart
    const displayedPaymentMethods = useMemo(() => {
        // First adjust volumes based on time/gateway
        const adjusted = adjustMetrics(paymentMethodsData, filters);
        // Then filter by specific Payment Type if selected
        const typeFilter = filters?.paymentType === 'All Types' ? 'All' : filters?.paymentType;
        return filterPaymentMethods(adjusted, typeFilter);
    }, [filters]);


    // Sorted countries for list
    const sortedCountries = useMemo(() => {
        if (!filteredCountries) return [];

        const sorted = [...filteredCountries].sort((a, b) => {
            let aVal, bVal;

            if (sortBy === 'name') {
                aVal = a.name;
                bVal = b.name;
                return sortOrder === 'asc'
                    ? aVal.localeCompare(bVal)
                    : bVal.localeCompare(aVal);
            }

            aVal = a[sortBy] || 0;
            bVal = b[sortBy] || 0;

            return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        });

        return sorted;
    }, [filteredCountries, sortBy, sortOrder]);

    const handleSort = (column) => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(column);
            setSortOrder('desc');
        }
    };

    const handleCountryClick = (countryName) => {
        navigate(`/metrics/billing-countries?country=${encodeURIComponent(countryName)}`);
    };

    // Listen for country selection events from the map
    useEffect(() => {
        const handleCountrySelected = (event) => {
            const countryName = event.detail.country;
            navigate(`/metrics/billing-countries?country=${encodeURIComponent(countryName)}`);
        };

        window.addEventListener('countrySelected', handleCountrySelected);
        return () => window.removeEventListener('countrySelected', handleCountrySelected);
    }, [navigate]);

    const SortIcon = ({ column }) => {
        if (sortBy !== column) return <ArrowUpDown size={14} className="sort-icon-inactive" />;
        return sortOrder === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />;
    };

    const formatNumberShort = (num) => {
        if (!num) return '0';
        if (num >= 1000000000) return (num / 1000000000).toFixed(1) + 'B';
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

    // Calculate Account Updater lift percentage
    const accountUpdaterLift = useMemo(() => {
        if (!displayedAccountUpdaterData || !displayedAccountUpdaterData.revenueRecovered) return '0.0';
        return (
            (displayedAccountUpdaterData.revenueRecovered /
                (displayedAccountUpdaterData.revenueRecovered +
                    (displayedAccountUpdaterData.revenueAtRisk - displayedAccountUpdaterData.revenueRecovered))) * 100
        ).toFixed(1);
    }, [displayedAccountUpdaterData]);

    return (
        <div className="home-page">
            {/* Payment Authorizations Section */}
            <div className="home-section">
                <h2 className="section-title">Payment Authorizations</h2>
                <p className="section-subtitle">Track where payments are coming from and how they are performing</p>

                {/* Row 1: Map + Payment Methods Pie */}
                <div className="payments-grid">
                    {/* Left: Map Module */}
                    <Card className="map-card">
                        <h3 className="map-title">Global Payment Volume Distribution</h3>
                        <GoogleGeoChart countriesData={filteredCountries} height={500} />

                        {/* Country List */}
                        <div className="country-list-container">
                            <div className="country-list-header">
                                <button
                                    className={`country-list-sort ${sortBy === 'name' ? 'active' : ''}`}
                                    onClick={() => handleSort('name')}
                                >
                                    Country <SortIcon column="name" />
                                </button>
                                <button
                                    className={`country-list-sort ${sortBy === 'volume' ? 'active' : ''}`}
                                    onClick={() => handleSort('volume')}
                                >
                                    Volume <SortIcon column="volume" />
                                </button>
                                <button
                                    className={`country-list-sort ${sortBy === 'transactions' ? 'active' : ''}`}
                                    onClick={() => handleSort('transactions')}
                                >
                                    Transactions <SortIcon column="transactions" />
                                </button>
                            </div>
                            <div className="country-list-body">
                                {sortedCountries.length > 0 ? (
                                    sortedCountries.slice(0, 5).map((country) => (
                                        <div
                                            key={country.name}
                                            className="country-list-row"
                                            onClick={() => handleCountryClick(country.name)}
                                        >
                                            <span className="country-list-name">{country.name}</span>
                                            <span className="country-list-stat">${formatNumberShort(country.volume)}</span>
                                            <span className="country-list-stat">{formatNumberShort(country.transactions)}</span>
                                        </div>
                                    ))
                                ) : (
                                    <div className="country-list-empty">No countries match the filter</div>
                                )}
                            </div>
                        </div>
                    </Card>

                    {/* Right: Payment Methods Pie Chart */}
                    <Card className="map-card">
                        <div className="card-header" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 className="map-title" style={{ margin: 0 }}>Payment Method Distribution</h3>
                            <a href="/payment-methods" style={{ color: '#6C43E0', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>View Details</a>
                        </div>
                        <GooglePieChart
                            data={displayedPaymentMethods}
                            dataKey="percentage"
                            nameKey="method"
                            height={400}
                            innerRadius={0.6}
                        />
                        {/* Method List Table */}
                        <div className="country-list-container" style={{ marginTop: '20px' }}>
                            <div className="country-list-header">
                                <div className="country-list-sort" style={{ flex: 2 }}>Method</div>
                                <div className="country-list-sort" style={{ flex: 1, textAlign: 'right' }}>Share</div>
                                <div className="country-list-sort" style={{ flex: 1, textAlign: 'right' }}>Volume</div>
                            </div>
                            <div className="country-list-body" style={{ maxHeight: '150px' }}>
                                {displayedPaymentMethods.map((method) => (
                                    <div key={method.method} className="country-list-row" onClick={() => navigate('/payment-methods')}>
                                        <span className="country-list-name" style={{ flex: 2 }}>{method.method}</span>
                                        <span className="country-list-stat" style={{ flex: 1 }}>{method.percentage.toFixed(1)}%</span>
                                        <span className="country-list-stat" style={{ flex: 1 }}>${formatNumberShort(method.volume)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Row 2: Three Auth Rate Modules */}
                <div className="stats-grid" style={{ marginTop: '24px', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    <StatCard
                        icon={TrendingUp}
                        label="Overall Payment Authorization"
                        value={`${displayedPaymentAuthData.overall.authRate.toFixed(1)}%`}
                        trend={displayedPaymentAuthData.overall.trend}
                        subMetric={`$${formatNumber(displayedPaymentAuthData.overall.volume)} authorized`}
                        link="/payment-authorizations?type=all"
                    />

                    <StatCard
                        icon={UserCheck}
                        label="Sign Up Payment Authorization"
                        value={`${displayedPaymentAuthData.signUp.authRate.toFixed(1)}%`}
                        trend={displayedPaymentAuthData.signUp.trend}
                        subMetric={`$${formatNumber(displayedPaymentAuthData.signUp.volume)} authorized`}
                        link="/payment-authorizations?type=signup"
                    />

                    <StatCard
                        icon={RefreshCw}
                        label="Recurring Payment Authorization"
                        value={`${displayedPaymentAuthData.recurring.authRate.toFixed(1)}%`}
                        trend={displayedPaymentAuthData.recurring.trend}
                        subMetric={`$${formatNumber(displayedPaymentAuthData.recurring.volume)} authorized`}
                        link="/payment-authorizations?type=recurring"
                    />
                </div>
            </div>

            {/* Account Updater Recovery */}
            <div className="home-section">
                <h2 className="section-title">Payment Recovery Engine</h2>
                <p className="section-subtitle">Optimize your safety nets and automated tools to maximize successful billing.</p>

                <div className="stats-grid stats-grid-4">
                    <StatCard
                        label="Account Updater"
                        value={`$${formatNumber(displayedAccountUpdaterData.revenueRecovered)}`}
                        trend={8.2}
                        subMetric={`${accountUpdaterLift}% lift in recovery`}
                        link="/account-updater-recovery"
                    />

                    <StatCard
                        label="Fail-over Gateway"
                        value="$3.1M"
                        trend={6.8}
                        subMetric="60.0% recovered"
                        link="/backup-gateway-recovery"
                    />

                    <StatCard
                        label="Payment Retry"
                        value="$4.8M"
                        trend={8.5}
                        subMetric="62.0% recovered"
                        link="/payment-retry-recovery"
                    />

                    <StatCard
                        label="Dunning"
                        value="$1.2M"
                        trend={-11}
                        subMetric="34.25% recovered"
                        link="/dunning-recovery"
                    />
                </div>
            </div>

            {/* Additional Metrics */}
            <div className="home-section">
                <h2 className="section-title">Risk and Dispute Management</h2>
                <p className="section-subtitle">Analyze transaction blocks, payment security measures, and financial impacts of disputes and refunds.</p>

                <div className="stats-grid stats-grid-4">
                    <StatCard
                        label="Customer Authentications"
                        value="89.2%"
                        trend={4.2}
                        subMetric="authentication success rate"
                        link="/customer-authentications"
                    />

                    <StatCard
                        label="Fraud Blocks"
                        value="1,456"
                        trend={-3.1}
                        subMetric="$3.47M blocked"
                        link="/fraud-blocks"
                    />

                    <StatCard
                        label="Refunds"
                        value="1,823"
                        trend={0.3}
                        subMetric="$437.5K refunded"
                        link="/refunds-detail"
                    />

                    <StatCard
                        label="Chargebacks"
                        value="234"
                        trend={-0.8}
                        subMetric="$56.1K disputed"
                        link="/chargebacks-detail"
                    />
                </div>
            </div>
        </div>
    );
}
