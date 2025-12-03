import React, { useMemo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import * as Icons from 'lucide-react';
import Card from '../components/ui/Card';
import GoogleGeoChart from '../components/charts/GoogleGeoChart';
import Badge from '../components/ui/Badge';
import FilterBar from '../components/ui/FilterBar';
import {
    kpiData,
    countriesData,
    authRateTrend,
    renewalTrend,
    scaTrend,
    tokenizationMigrationTrend,
    fraudTrendData,
    chargebackTrendData,
    refundTrendData,
    gatewayResponseTrends
} from '../data/mockData';
import { filterByTimeRange, filterByCountry, adjustTrendData } from '../utils/filterData';
import './HomePage.css';

export default function HomePage() {
    const navigate = useNavigate();
    const [sortBy, setSortBy] = useState('volume'); // 'volume', 'transactions', 'name'
    const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

    const [filters, setFilters] = useState({
        timeRange: '30 days',
        country: 'All Countries',
        paymentType: 'All Types',
        gateway: 'Any',
        currency: 'All Currencies'
    });

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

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
        },
        {
            name: 'paymentType',
            label: 'Payment Method',
            options: ['All Types', 'Credit Card', 'Debit Card', 'PayPal', 'Apple Pay', 'Google Pay', 'Bank Transfer']
        },
        {
            name: 'gateway',
            label: 'Gateway',
            options: ['Any', 'Stripe', 'Adyen', 'Braintree', 'PayPal', 'Square', 'Checkout.com']
        },
        {
            name: 'currency',
            label: 'Currency',
            options: ['All Currencies', 'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD']
        }
    ];

    // HomePage doesn't use external filters - all filtering is done via embedded controls

    // Show all countries on homepage (no filtering)
    const filteredCountries = countriesData;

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

    const metrics = useMemo(() => {

        // Helper to get latest value from time series (no filtering on homepage)
        const getMetric = (data, valueKey = 'value') => {
            if (!data || data.length === 0) return { value: 0, trend: 0 };

            const latest = data[data.length - 1];
            const previous = data[0];

            const val = latest[valueKey];
            const prevVal = previous[valueKey];

            const trend = prevVal ? ((val - prevVal) / prevVal) * 100 : 0;

            return { value: val, trend };
        };

        // Helper for summing up values
        const getSumMetric = (data, valueKey) => {
            const sum = data.reduce((acc, curr) => acc + (curr[valueKey] || 0), 0);
            return { value: sum };
        };

        const filteredAuthRate = filterByTimeRange(adjustTrendData(authRateTrend, filters), filters.timeRange);
        const filteredRenewal = filterByTimeRange(adjustTrendData(renewalTrend, filters), filters.timeRange);
        const filteredSca = filterByTimeRange(adjustTrendData(scaTrend, filters), filters.timeRange);
        const filteredFraud = filterByTimeRange(adjustTrendData(fraudTrendData, filters), filters.timeRange);

        const signup = getMetric(filteredAuthRate);
        const renewal = getMetric(filteredRenewal);
        const sca = getMetric(filteredSca);
        const fraud = getSumMetric(filteredFraud, 'blockedCount');

        return {
            signup,
            renewal,
            sca,
            fraud
        };
    }, [filters]);

    // Listen for country selection events from the map
    useEffect(() => {
        const handleCountrySelected = (event) => {
            const countryName = event.detail.country;
            navigate(`/metrics/billing-countries?country=${encodeURIComponent(countryName)}`);
        };

        window.addEventListener('countrySelected', handleCountrySelected);
        return () => window.removeEventListener('countrySelected', handleCountrySelected);
    }, [navigate]);

    // No active filters on homepage (removed global filter system)
    const activeFiltersCount = 0;

    const SortIcon = ({ column }) => {
        if (sortBy !== column) return <ArrowUpDown size={14} className="sort-icon-inactive" />;
        return sortOrder === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />;
    };

    const formatNumber = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

    return (
        <div className="home-page">
            <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                config={filterConfig}
            />

            {/* Sign-up Activity Performance Section */}
            <div className="home-section">
                <h2 className="section-title">Sign-up Activity Performance</h2>
                <p className="section-subtitle">Identifying value leakage across regional payment methods and authentication steps.</p>

                <div className="signup-grid">
                    <Card className="map-card">
                        <h3 className="map-title">Global Payment Volume Distribution</h3>
                        <GoogleGeoChart countriesData={filteredCountries} height="100%" />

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
                                {sortedCountries.map((country, index) => (
                                    <div
                                        key={country.name}
                                        className="country-list-row"
                                        onClick={() => handleCountryClick(country.name)}
                                    >
                                        <span className="country-list-name">{country.name}</span>
                                        <span className="country-list-stat">${formatNumber(country.volume)}</span>
                                        <span className="country-list-stat">{formatNumber(country.transactions)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>

                    <div className="signup-metrics">
                        <StatCard
                            icon={Icons['TrendingUp']}
                            label="Sign-up Auth Rate"
                            value={`${metrics.signup.value.toFixed(1)}%`}
                            trend={metrics.signup.trend}
                            subMetric={`last ${filters.timeRange}`}
                        />

                        <StatCard
                            icon={Icons[kpiData.gatewayHealth.icon]}
                            label="Gateway Health"
                            value={kpiData.gatewayHealth.value}
                            trend={undefined}
                            subMetric={kpiData.gatewayHealth.subMetric}
                        />

                        <StatCard
                            icon={Icons[kpiData.scaChallengeRate.icon]}
                            label="SCA Challenge Rate"
                            value={`${metrics.sca.value.toFixed(1)}%`}
                            trend={metrics.sca.trend}
                            subMetric={kpiData.scaChallengeRate.subMetric}
                        />
                    </div>
                </div>
            </div>

            {/* Recurring Activity Performances Section */}
            <div className="home-section">
                <h2 className="section-title">Recurring Activity Performances</h2>
                <p className="section-subtitle">Recurring payment performance, involuntary churn analysis, and automated recovery efficiency.</p>

                <div className="kpi-grid kpi-grid-4">
                    <StatCard
                        icon={Icons['RefreshCw']}
                        label="Renewal Auth Rate"
                        value={`${metrics.renewal.value.toFixed(1)}%`}
                        trend={metrics.renewal.trend}
                        subMetric={`${filters.timeRange} trend`}
                    />

                    <StatCard
                        icon={Icons[kpiData.retryRecovery.icon]}
                        label="Retry Recovery"
                        value={kpiData.retryRecovery.value}
                        trend={kpiData.retryRecovery.trend}
                        subMetric={kpiData.retryRecovery.subMetric}
                    />

                    <StatCard
                        icon={Icons[kpiData.cardUpdates.icon]}
                        label="Account Updater"
                        value={kpiData.cardUpdates.value}
                        trend={kpiData.cardUpdates.trend}
                        subMetric={kpiData.cardUpdates.subMetric}
                    />

                    <StatCard
                        icon={Icons[kpiData.recoveredRevenue.icon]}
                        label="Recovered Revenue"
                        value={`$${(kpiData.recoveredRevenue.value / 1000000).toFixed(2)}M`}
                        trend={kpiData.recoveredRevenue.trend}
                        subMetric={kpiData.recoveredRevenue.subMetric}
                    />
                </div>
            </div>

            {/* Payment Lifecycle Section */}
            <div className="home-section">
                <h2 className="section-title">Payment Lifecycle</h2>
                <p className="section-subtitle">Tracking the flow from Tokenization to Fraud Scoring, Refunds, and Chargebacks.</p>

                <div className="kpi-grid kpi-grid-4">
                    <StatCard
                        icon={Icons[kpiData.tokenizationRate.icon]}
                        label="Tokenization Rate"
                        value={kpiData.tokenizationRate.value}
                        trend={kpiData.tokenizationRate.trend}
                        subMetric={kpiData.tokenizationRate.subMetric}
                    />

                    <StatCard
                        icon={Icons[kpiData.fraudBlocks.icon]}
                        label="Fraud Blocks"
                        value={metrics.fraud.value.toLocaleString()}
                        trend={kpiData.fraudBlocks.trend}
                        subMetric="total blocks"
                    />

                    <StatCard
                        icon={Icons[kpiData.refunds.icon]}
                        label="Refunds"
                        value={kpiData.refunds.value}
                        trend={kpiData.refunds.trend}
                        subMetric={kpiData.refunds.subMetric}
                    />

                    <StatCard
                        icon={Icons[kpiData.chargebacks.icon]}
                        label="Chargebacks"
                        value={kpiData.chargebacks.value}
                        trend={kpiData.chargebacks.trend}
                        subMetric={kpiData.chargebacks.subMetric}
                        link="/metrics/chargebacks"
                        inverse={kpiData.chargebacks.inverse}
                    />
                </div>
            </div>
        </div>
    );
}
