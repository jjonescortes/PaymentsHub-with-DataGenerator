import React, { useMemo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import KPITile from '../components/tiles/KPITile';
import Card from '../components/ui/Card';
import GoogleGeoChart from '../components/charts/GoogleGeoChart';
import Badge from '../components/ui/Badge';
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
    gatewayResponseTrends,
    retryData
} from '../data/mockData';
import { filterByTimeRange, filterByCountry, adjustTrendData } from '../utils/filterData';
import './HomePage.css';

export default function HomePage({ filters }) {
    const navigate = useNavigate();
    const [sortBy, setSortBy] = useState('volume'); // 'volume', 'transactions', 'name'
    const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

    // Filter countries for map
    const filteredCountries = useMemo(() => {
        return filterByCountry(countriesData, filters?.country);
    }, [filters?.country]);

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

    // Calculate dynamic metrics based on filters
    const metrics = useMemo(() => {
        const timeRange = filters?.timeRange || '30 days';

        // Helper to get latest value and trend from time series
        const getMetric = (data, valueKey = 'value') => {
            // Apply mock filtering to trend data
            const adjustedData = adjustTrendData(data, filters);
            const filtered = filterByTimeRange(adjustedData, timeRange);

            if (!filtered || filtered.length === 0) return { value: 0, trend: 0 };

            const latest = filtered[filtered.length - 1];
            const previous = filtered[0]; // Compare with start of period

            const val = latest[valueKey];
            const prevVal = previous[valueKey];

            const trend = prevVal ? ((val - prevVal) / prevVal) * 100 : 0;

            return { value: val, trend };
        };

        // Helper for summing up values (e.g. fraud blocks)
        const getSumMetric = (data, valueKey) => {
            const adjustedData = adjustTrendData(data, filters);
            const filtered = filterByTimeRange(adjustedData, timeRange);
            const sum = filtered.reduce((acc, curr) => acc + (curr[valueKey] || 0), 0);
            return { value: sum };
        };

        const signup = getMetric(authRateTrend);
        const renewal = getMetric(renewalTrend);
        const sca = getMetric(scaTrend);
        const fraud = getSumMetric(fraudTrendData, 'blockedCount');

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

    const activeFiltersCount = [
        filters?.country !== 'All Countries',
        filters?.gateway !== 'Any',
        filters?.paymentType !== 'All Types'
    ].filter(Boolean).length;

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
            {/* Authentication Performance Section */}
            <div className="home-section">
                <h2 className="section-title">Authentication Performance</h2>
                <p className="section-subtitle">Tracking authorization success rates across sign-up and recurring payment flows to identify optimization opportunities.</p>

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
                        <KPITile
                            icon="TrendingUp"
                            label="Overall Auth Rate"
                            value={`${((metrics.signup.value + metrics.renewal.value) / 2).toFixed(1)}%`}
                            trend={(metrics.signup.trend + metrics.renewal.trend) / 2}
                            subMetric={`${filters?.timeRange || '30 days'} average`}
                            link="/metrics/signup-payments"
                        />

                        <KPITile
                            icon="UserCheck"
                            label="Sign-up Auth Rate"
                            value={`${metrics.signup.value.toFixed(1)}%`}
                            trend={metrics.signup.trend}
                            subMetric={`${filters?.timeRange || '30 days'} trend`}
                            link="/metrics/signup-payments"
                        />

                        <KPITile
                            icon="RefreshCw"
                            label="Renewal Auth Rate"
                            value={`${metrics.renewal.value.toFixed(1)}%`}
                            trend={metrics.renewal.trend}
                            subMetric={`${filters?.timeRange || '30 days'} trend`}
                            link="/metrics/recurring-payments"
                        />
                    </div>
                </div>
            </div>

            {/* Recurring Activity Performances Section */}
            <div className="home-section">
                <h2 className="section-title">Recurring Activity Performances</h2>
                <p className="section-subtitle">Recurring payment performance, involuntary churn analysis, and automated recovery efficiency.</p>

                <div className="kpi-grid kpi-grid-4">
                    <KPITile
                        icon={kpiData.retryRecovery.icon}
                        label="Retry Recovery"
                        value={kpiData.retryRecovery.value}
                        trend={kpiData.retryRecovery.trend}
                        subMetric={kpiData.retryRecovery.subMetric}
                        link="/metrics/payment-retries"
                    />

                    <KPITile
                        icon={kpiData.cardUpdates.icon}
                        label="Account Updater"
                        value={kpiData.cardUpdates.value}
                        trend={kpiData.cardUpdates.trend}
                        subMetric={kpiData.cardUpdates.subMetric}
                        link="/metrics/account-updater"
                    />

                    <KPITile
                        icon={kpiData.gatewayFraudDeclines.icon}
                        label="Issuer Fraud Blocks"
                        value={kpiData.gatewayFraudDeclines.value}
                        trend={kpiData.gatewayFraudDeclines.trend}
                        subMetric="flagged by issuer/gateway"
                        link="/metrics/fraud-protection"
                        inverse={kpiData.gatewayFraudDeclines.inverse}
                    />

                    <KPITile
                        icon={kpiData.recoveredRevenue.icon}
                        label="Recovered Revenue"
                        value={`$${(kpiData.recoveredRevenue.value / 1000000).toFixed(2)}M`}
                        trend={kpiData.recoveredRevenue.trend}
                        subMetric={kpiData.recoveredRevenue.subMetric}
                        link="/metrics/recovered-revenue"
                    />
                </div>
            </div>

            {/* Payment Lifecycle Section */}
            <div className="home-section">
                <h2 className="section-title">Payment Lifecycle</h2>
                <p className="section-subtitle">Tracking the flow from Tokenization to Fraud Scoring, Refunds, and Chargebacks.</p>

                <div className="kpi-grid kpi-grid-4">
                    {/* Tokenization tile hidden but keeping code for future use
                    <KPITile
                        icon={kpiData.tokenizationRate.icon}
                        label="Tokenization Rate"
                        value={kpiData.tokenizationRate.value}
                        trend={kpiData.tokenizationRate.trend}
                        subMetric={kpiData.tokenizationRate.subMetric}
                        link="/metrics/tokenization"
                    />
                    */}

                    <KPITile
                        icon={kpiData.scaChallengeRate.icon}
                        label="SCA Challenge Rate"
                        value={`${metrics.sca.value.toFixed(1)}%`}
                        trend={metrics.sca.trend}
                        subMetric={kpiData.scaChallengeRate.subMetric}
                        link="/metrics/sca-challenges"
                    />

                    <KPITile
                        icon={kpiData.fraudBlocks.icon}
                        label="Fraud Blocks"
                        value={metrics.fraud.value.toLocaleString()}
                        trend={kpiData.fraudBlocks.trend}
                        subMetric="total blocks"
                        link="/metrics/fraud-protection"
                        inverse={kpiData.fraudBlocks.inverse}
                    />

                    <KPITile
                        icon={kpiData.refunds.icon}
                        label="Refunds"
                        value={kpiData.refunds.value}
                        trend={kpiData.refunds.trend}
                        subMetric={kpiData.refunds.subMetric}
                        link="/metrics/refunds"
                        inverse={kpiData.refunds.inverse}
                    />

                    <KPITile
                        icon={kpiData.chargebacks.icon}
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
