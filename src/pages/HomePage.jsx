import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import KPITile from '../components/tiles/KPITile';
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
    gatewayResponseTrends
} from '../data/mockData';
import { filterByTimeRange, filterByCountry, adjustTrendData } from '../utils/filterData';
import './HomePage.css';

export default function HomePage({ filters }) {
    const navigate = useNavigate();

    // Filter countries for map
    const filteredCountries = useMemo(() => {
        return filterByCountry(countriesData, filters?.country);
    }, [filters?.country]);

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

    const activeFiltersCount = [
        filters?.country !== 'All Countries',
        filters?.gateway !== 'Any',
        filters?.paymentType !== 'All Types'
    ].filter(Boolean).length;

    return (
        <div className="home-page">
            {/* Header for Alignment */}
            <div className="dashboard-header">
                <div className="header-content">
                    <h2 className="section-title">Global Payment Distribution</h2>
                    {activeFiltersCount > 0 && (
                        <div className="active-filters">
                            <span className="filter-label">Filtering by:</span>
                            {filters?.country !== 'All Countries' && <Badge variant="primary" size="sm">{filters.country}</Badge>}
                            {filters?.gateway !== 'Any' && <Badge variant="primary" size="sm">{filters.gateway}</Badge>}
                            {filters?.paymentType !== 'All Types' && <Badge variant="primary" size="sm">{filters.paymentType}</Badge>}
                        </div>
                    )}
                </div>
            </div>

            {/* Hero Section: Map + Auth Rate Cards */}
            <div className="hero-section">
                <div className="hero-map">
                    <GoogleGeoChart countriesData={filteredCountries} height={500} />
                </div>

                <div className="hero-cards">
                    <div className="auth-card">
                        <div className="auth-card-header">
                            <span className="auth-card-label">Sign-up Auth Rate</span>
                            <button
                                className="auth-card-link"
                                onClick={() => navigate('/metrics/signup-payments')}
                                aria-label="View signup payments details"
                            >
                                <ArrowRight size={18} />
                            </button>
                        </div>
                        <div className="auth-card-value">{metrics.signup.value.toFixed(1)}%</div>
                        <div className={`auth-card-trend ${metrics.signup.trend > 0 ? 'positive' : 'negative'}`}>
                            <span>{metrics.signup.trend > 0 ? '↑' : '↓'} {Math.abs(metrics.signup.trend).toFixed(1)}%</span>
                        </div>
                        <div className="auth-card-submetric">{filters?.timeRange || '30 days'} trend</div>
                    </div>

                    <div className="auth-card">
                        <div className="auth-card-header">
                            <span className="auth-card-label">Renewal Auth Rate</span>
                            <button
                                className="auth-card-link"
                                onClick={() => navigate('/metrics/recurring-payments')}
                                aria-label="View recurring payments details"
                            >
                                <ArrowRight size={18} />
                            </button>
                        </div>
                        <div className="auth-card-value">{metrics.renewal.value.toFixed(1)}%</div>
                        <div className={`auth-card-trend ${metrics.renewal.trend > 0 ? 'positive' : 'negative'}`}>
                            <span>{metrics.renewal.trend > 0 ? '↑' : '↓'} {Math.abs(metrics.renewal.trend).toFixed(1)}%</span>
                        </div>
                        <div className="auth-card-submetric">{filters?.timeRange || '30 days'} trend</div>
                    </div>
                </div>
            </div>

            {/* Success Optimization */}
            <div className="home-section">
                <h2 className="section-title">Success Optimization</h2>
                <div className="kpi-grid kpi-grid-2">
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
                        label="Card Updates"
                        value={kpiData.cardUpdates.value}
                        trend={kpiData.cardUpdates.trend}
                        subMetric={kpiData.cardUpdates.subMetric}
                        link="/metrics/account-updater"
                    />
                </div>
            </div>

            {/* Infrastructure & Compliance */}
            <div className="home-section">
                <h2 className="section-title">Infrastructure & Compliance</h2>
                <div className="kpi-grid">
                    <KPITile
                        icon={kpiData.gatewayHealth.icon}
                        label="Gateway Health"
                        value={kpiData.gatewayHealth.value}
                        status={kpiData.gatewayHealth.status}
                        subMetric={kpiData.gatewayHealth.subMetric}
                        link="/metrics/gateway-failover"
                    />

                    <KPITile
                        icon={kpiData.scaChallengeRate.icon}
                        label="SCA Challenge Rate"
                        value={`${metrics.sca.value.toFixed(1)}%`}
                        trend={metrics.sca.trend}
                        subMetric={kpiData.scaChallengeRate.subMetric}
                        link="/metrics/sca-challenges"
                    />

                    <KPITile
                        icon={kpiData.tokenizationRate.icon}
                        label="Tokenization Rate"
                        value={kpiData.tokenizationRate.value}
                        trend={kpiData.tokenizationRate.trend}
                        subMetric={kpiData.tokenizationRate.subMetric}
                        link="/metrics/tokenization"
                    />
                </div>
            </div>

            {/* Risk & Disputes */}
            <div className="home-section">
                <h2 className="section-title">Risk & Disputes</h2>
                <div className="kpi-grid">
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
                        icon={kpiData.chargebacks.icon}
                        label="Chargebacks"
                        value={kpiData.chargebacks.value}
                        trend={kpiData.chargebacks.trend}
                        subMetric={kpiData.chargebacks.subMetric}
                        link="/metrics/chargebacks"
                        inverse={kpiData.chargebacks.inverse}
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
                </div>
            </div>
        </div>
    );
}
