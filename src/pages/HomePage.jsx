import React, { useMemo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpDown, ArrowUp, ArrowDown, TrendingUp, UserCheck, RefreshCw } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import Card from '../components/ui/Card';
import GoogleGeoChart from '../components/charts/GoogleGeoChart';
import FilterBar from '../components/ui/FilterBar';
import {
    countriesData,
    paymentAuthData,
    accountUpdaterRecoveryData
} from '../data/mockData';
import { filterByCountry } from '../utils/filterData';
import { formatNumber } from '../utils/formatters';
import './HomePage.css';

export default function HomePage({ filters }) {
    const navigate = useNavigate();
    const [sortBy, setSortBy] = useState('volume');
    const [sortOrder, setSortOrder] = useState('desc');

    const [localFilters, setLocalFilters] = useState({
        timeRange: '30 days',
        country: 'All',
        gateway: 'All',
        paymentMethod: 'All'
    });

    const handleFilterChange = (filterName, value) => {
        setLocalFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const filterConfig = [
        {
            name: 'timeRange',
            label: 'Date',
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

    // Countries for map - show all countries for visualization
    const filteredCountries = useMemo(() => {
        return countriesData;
    }, []);

    // Sorted countries for list
    const sortedCountries = useMemo(() => {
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
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

    // Calculate Account Updater lift percentage
    const accountUpdaterLift = (
        (accountUpdaterRecoveryData.revenueRecovered /
            (accountUpdaterRecoveryData.revenueRecovered +
                (accountUpdaterRecoveryData.revenueAtRisk - accountUpdaterRecoveryData.revenueRecovered))) * 100
    ).toFixed(1);

    return (
        <div className="home-page">
            {/* Payment Authorizations Section */}
            <div className="home-section">
                <h2 className="section-title">Payment Authorizations</h2>
                <p className="section-subtitle">Track where payments are coming from and how they are performing</p>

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
                                {sortedCountries.slice(0, 10).map((country) => (
                                    <div
                                        key={country.name}
                                        className="country-list-row"
                                        onClick={() => handleCountryClick(country.name)}
                                    >
                                        <span className="country-list-name">{country.name}</span>
                                        <span className="country-list-stat">${formatNumberShort(country.volume)}</span>
                                        <span className="country-list-stat">{formatNumberShort(country.transactions)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Right: Three Auth Rate Modules */}
                    <div className="auth-modules">
                        <StatCard
                            icon={TrendingUp}
                            label="Overall Payment Authorization"
                            value={`${paymentAuthData.overall.authRate.toFixed(1)}%`}
                            trend={paymentAuthData.overall.trend}
                            subMetric={`$${formatNumber(paymentAuthData.overall.volume)} authorized`}
                            link="/payment-authorizations?type=all"
                        />

                        <StatCard
                            icon={UserCheck}
                            label="Sign Up Payment Authorization"
                            value={`${paymentAuthData.signUp.authRate.toFixed(1)}%`}
                            trend={paymentAuthData.signUp.trend}
                            subMetric={`$${formatNumber(paymentAuthData.signUp.volume)} authorized`}
                            link="/payment-authorizations?type=signup"
                        />

                        <StatCard
                            icon={RefreshCw}
                            label="Recurring Payment Authorization"
                            value={`${paymentAuthData.recurring.authRate.toFixed(1)}%`}
                            trend={paymentAuthData.recurring.trend}
                            subMetric={`$${formatNumber(paymentAuthData.recurring.volume)} authorized`}
                            link="/payment-authorizations?type=recurring"
                        />
                    </div>
                </div>
            </div>

            {/* Account Updater Recovery */}
            <div className="home-section">
                <h2 className="section-title">Payment Recovery Engine</h2>
                <p className="section-subtitle">Optimize your safety nets and automated tools to maximize successful billing.</p>

                <div className="stats-grid stats-grid-4">
                    <StatCard
                        label="Updated Cards"
                        value={`${accountUpdaterLift}%`}
                        trend={8.2}
                        subMetric={`$${formatNumber(accountUpdaterRecoveryData.revenueRecovered)} recovered`}
                        link="/account-updater-recovery"
                    />

                    <StatCard
                        label="Fail-over Gateway Recovery"
                        value="60.0%"
                        trend={6.8}
                        subMetric="$3.14M recovered"
                        link="/backup-gateway-recovery"
                    />

                    <StatCard
                        label="Payment Retry Recovery"
                        value="62.0%"
                        trend={8.5}
                        subMetric="$4.85M recovered"
                        link="/payment-retry-recovery"
                    />

                    <StatCard
                        label="Dunning Recovery"
                        value="34.25%"
                        trend={-11}
                        subMetric="40,829 recovered / 119,210 in dunning"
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
