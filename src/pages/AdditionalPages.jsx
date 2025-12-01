// Simplified detail pages for remaining metrics

import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import GoogleAreaChart from '../components/charts/GoogleAreaChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import GoogleGeoChart from '../components/charts/GoogleGeoChart';
import {
    scaChallengeData,
    scaTrend,
    timeToRecoveryData,
    tokenizationMigrationTrend,
    cardStatusTrend,
    fraudTrendData,
    chargebackTrendData,
    refundTrendData,
    paymentMethodsData,
    gatewayData,
    recoveredRevenueData,
    recoveryStrategyData,
    recoveredRevenueComparison,
    recoveryBreakdownTotal,
    recoveryBreakdownOverTime,
    countriesData
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import { filterByTimeRange, filterByPaymentType, filterByGateway, adjustTrendData } from '../utils/filterData';
import { COLORS, CHART_COLORS } from '../data/constants';
import './DetailPage.css';

export function ScaChallenges({ filters }) {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        return filterByTimeRange(scaTrend, filters?.timeRange);
    }, [filters?.timeRange]);

    const challengeRateData = scaChallengeData.map(d => ({
        name: d.method,
        value: d.challengeRate
    }));

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="SCA Challenges"
                description="Strong Customer Authentication challenge rates by payment method. Monitor how often customers are required to complete additional authentication steps and track success rates to optimize the balance between security and user experience."
            />

            <div className="stats-grid">
                <StatCard label="Overall Challenge Rate" value="8.7%" trend={1.2} subMetric="of all transactions" />
                <StatCard label="Challenge Success Rate" value="89.2%" trend={2.3} subMetric="customers completing auth" />
                <StatCard label="Total Challenges" value={formatNumber(24538400)} trend={3.1} subMetric="this month" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">SCA Challenge Trend ({filters?.timeRange || '30 days'})</h3>
                <GoogleLineChart
                    data={filteredTrend}
                    lines={[
                        { dataKey: 'value', color: '#6C43E0', name: 'Challenge Rate %' }
                    ]}
                    xKey="date"
                    height={300}
                />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Challenge Rate by Payment Method</h3>
                <GoogleBarChart data={challengeRateData} dataKey="value" xKey="name" layout="vertical" height={300} />
            </div>
        </div>
    );
}

export function PaymentRetries({ filters }) {
    const navigate = useNavigate();

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Payment Retries"
                description="Track recovery rates and success by retry attempt. Understand how retry strategies impact revenue recovery and optimize retry timing and frequency to maximize successful payment collection while minimizing customer friction."
            />

            <div className="stats-grid">
                <StatCard label="Total Recovered" value="$4.85M" trend={8.5} subMetric="this month" />
                <StatCard label="Transactions Recovered" value={formatNumber(81200)} trend={6.2} subMetric="successful retries" />
                <StatCard label="Overall Recovery Rate" value="62.4%" trend={3.8} subMetric="of failed payments" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Time to Recovery</h3>
                <GoogleBarChart
                    data={timeToRecoveryData}
                    dataKey="revenue"
                    xKey="day"
                    color="#10b981"
                    height={300}
                />
            </div>
        </div>
    );
}

export function Tokenization({ filters }) {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        return filterByTimeRange(tokenizationMigrationTrend, filters?.timeRange);
    }, [filters?.timeRange]);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Tokenization Coverage"
                description="Token type distribution showing split between non-tokenized PANs, gateway tokens, network tokens, and legacy tokens. Higher tokenization rates improve security, reduce PCI scope, and can increase authorization rates through network token benefits."
            />

            <div className="stats-grid">
                <StatCard label="Tokenization Rate" value="87.7%" trend={5.3} subMetric="of all payment methods" />
                <StatCard label="Total Tokens" value={formatNumber(3868000)} trend={7.2} subMetric="active tokens" />
                <StatCard label="Non-tokenized PANs" value={formatNumber(542000)} trend={-8.1} subMetric="remaining to migrate" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Tokenization Migration Trend ({filters?.timeRange || '6 months'})</h3>
                <GoogleAreaChart
                    data={filteredTrend}
                    dataKeys={['networkTokens', 'gatewayTokens', 'nonTokenized']}
                    xKey="month"
                    colors={['#10b981', '#6C43E0', '#ef4444']}
                    stacked={true}
                    height={300}
                />
            </div>
        </div>
    );
}

export function AccountUpdater({ filters }) {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        return filterByTimeRange(cardStatusTrend, filters?.timeRange);
    }, [filters?.timeRange]);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Account Updater"
                description="Track current vs expired cards, card update success rates, and failure reasons. Proactive card updates reduce involuntary churn and improve recurring payment success rates by keeping payment methods current."
            />

            <div className="stats-grid">
                <StatCard label="Current Cards" value={formatNumber(3456000)} trend={2.1} subMetric="valid payment methods" />
                <StatCard label="Expired Cards" value={formatNumber(892000)} trend={-5.4} subMetric="requiring updates" />
                <StatCard label="Update Success" value={formatNumber(7845)} trend={12.1} subMetric="cards updated" />
                <StatCard label="Update Failed" value={formatNumber(1234)} trend={-3.2} subMetric="update failures" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Card Status Trend ({filters?.timeRange || '30 days'})</h3>
                <GoogleAreaChart
                    data={filteredTrend}
                    dataKeys={['current', 'expired']}
                    xKey="date"
                    colors={['#10b981', '#ef4444']}
                    stacked={true}
                    height={300}
                />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Updates by Country</h3>
                <GoogleGeoChart countriesData={countriesData} height="400px" />
            </div>
        </div>
    );
}

export function RecoveredRevenue({ filters }) {
    const navigate = useNavigate();

    const filteredComparison = useMemo(() => {
        return recoveredRevenueComparison;
    }, [filters?.timeRange]);

    // Series for the stacked bar charts
    const breakdownSeries = [
        { dataKey: 'Account Updater', color: CHART_COLORS[0], name: 'Account Updater' },
        { dataKey: 'Expired Card Management', color: CHART_COLORS[1], name: 'Expired Card Management' },
        { dataKey: 'Intelligent Retries', color: CHART_COLORS[2], name: 'Intelligent Retries' },
        { dataKey: 'Customer Updates', color: CHART_COLORS[3], name: 'Customer Updates (Dunning)' },
        { dataKey: 'Backup Payment Method', color: CHART_COLORS[4], name: 'Backup Payment Method' },
        { dataKey: 'External Recovery', color: CHART_COLORS[5], name: 'External Recovery' }
    ];

    // Series for the total horizontal bar
    const totalBreakdownData = useMemo(() => {
        const row = { name: 'Total' };
        recoveryBreakdownTotal.forEach(item => {
            row[item.category] = item.amount;
        });
        return [row];
    }, []);

    const totalBreakdownSeries = recoveryBreakdownTotal.map((item, index) => ({
        dataKey: item.category,
        color: CHART_COLORS[index % CHART_COLORS.length],
        name: item.category
    }));

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Recovered Revenue"
                description="Analyze revenue recovered through various strategies including Account Updater, Smart Retries, and Dunning. Maximizing recovered revenue is critical for reducing involuntary churn and maintaining healthy CLV."
            />

            <div className="stats-grid">
                <StatCard label="Total Recovered" value={`$${(recoveredRevenueData.totalRecovered / 1000000).toFixed(2)}M`} trend={recoveredRevenueData.trend} subMetric="last 12 months" />
                <StatCard label="Recovery Rate" value={`${recoveredRevenueData.recoveryRate}%`} trend={2.4} subMetric="of at-risk revenue" />
                <StatCard label="Active Events" value={formatNumber(recoveredRevenueData.activeEvents)} trend={-1.2} subMetric="ongoing recovery efforts" />
                <StatCard label="Month-to-Date" value={`$${formatNumber(recoveredRevenueData.monthToDate)}`} trend={recoveredRevenueData.mtdGrowth} subMetric="vs previous year" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Total Recovered Revenue ({filters?.timeRange || '12 months'})</h3>
                <GoogleLineChart
                    data={filteredComparison}
                    lines={[
                        { dataKey: 'currentYear', color: COLORS.primary, name: 'Amount Saved' },
                        { dataKey: 'previousYear', color: COLORS.textLight, name: 'Previous Year' }
                    ]}
                    xKey="month"
                    height={350}
                />
            </div>

            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Amount Recovered (Total)</h3>
                    <GoogleBarChart
                        data={totalBreakdownData}
                        series={totalBreakdownSeries}
                        xKey="name"
                        layout="horizontal"
                        stacked={true}
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Recovered Invoice Amount (Over Time)</h3>
                    <GoogleBarChart
                        data={recoveryBreakdownOverTime}
                        series={breakdownSeries}
                        xKey="month"
                        layout="vertical"
                        stacked={true}
                        height={300}
                    />
                </div>
            </div>
        </div>
    );
}

export function FraudProtection({ filters }) {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        const adjusted = adjustTrendData(fraudTrendData, filters);
        return filterByTimeRange(adjusted, filters?.timeRange);
    }, [filters]);

    const filteredPaymentMethods = useMemo(() => {
        return filterByPaymentType(paymentMethodsData, filters?.paymentType);
    }, [filters?.paymentType]);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, filters?.gateway);
    }, [filters?.gateway]);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Fraud Protection"
                description="Monitor blocked transaction count, blocked volume, average risk scores, and rule performance. Balance fraud prevention with customer experience by tracking false positive rates and rule accuracy."
            />

            <div className="stats-grid">
                <StatCard label="Blocked Transactions" value={formatNumber(1456)} trend={-3.1} subMetric="fraudulent attempts" />
                <StatCard label="Blocked Volume" value="$3.47M" trend={-2.8} subMetric="prevented losses" />
                <StatCard label="Avg Risk Score" value="23.4" trend={-1.2} subMetric="out of 100" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Fraud Blocks Trend ({filters?.timeRange || '1 year'})</h3>
                <GoogleLineChart
                    data={filteredTrend}
                    lines={[
                        { dataKey: 'blockedCount', color: '#ef4444', name: 'Blocked Transactions' }
                    ]}
                    xKey="date"
                    height={300}
                />
            </div>

            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Fraud by Payment Method</h3>
                    <GooglePieChart data={filteredPaymentMethods} dataKey="percentage" nameKey="method" height={300} />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Fraud by Gateway</h3>
                    <GoogleBarChart
                        data={filteredGateways}
                        dataKey="incidents"
                        xKey="name"
                        color="#ef4444"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>
        </div>
    );
}

export function Chargebacks({ filters }) {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        const adjusted = adjustTrendData(chargebackTrendData, filters);
        return filterByTimeRange(adjusted, filters?.timeRange);
    }, [filters]);

    const filteredPaymentMethods = useMemo(() => {
        return filterByPaymentType(paymentMethodsData, filters?.paymentType);
    }, [filters?.paymentType]);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, filters?.gateway);
    }, [filters?.gateway]);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Chargebacks Analysis"
                description="Track total chargeback count, disputed amounts, and win rates by reason code. Understanding chargeback patterns helps improve fraud prevention, customer service, and dispute resolution strategies."
            />

            <div className="stats-grid">
                <StatCard label="Total Chargebacks" value={formatNumber(234)} trend={-0.8} subMetric="this month" />
                <StatCard label="Chargeback Amount" value="$56.1K" trend={-1.2} subMetric="disputed volume" />
                <StatCard label="Win Rate" value="58.3%" trend={4.2} subMetric="disputes won" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Chargeback Trend ({filters?.timeRange || '6 months'})</h3>
                <GoogleAreaChart
                    data={filteredTrend}
                    dataKey="count"
                    xKey="month"
                    color="#ef4444"
                    height={300}
                />
            </div>

            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Chargebacks by Payment Method</h3>
                    <GooglePieChart data={filteredPaymentMethods} dataKey="percentage" nameKey="method" height={300} />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Chargebacks by Gateway</h3>
                    <GoogleBarChart
                        data={filteredGateways}
                        dataKey="incidents"
                        xKey="name"
                        color="#ef4444"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>
        </div>
    );
}

export function Refunds({ filters }) {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        const adjusted = adjustTrendData(refundTrendData, filters);
        return filterByTimeRange(adjusted, filters?.timeRange);
    }, [filters]);

    const filteredPaymentMethods = useMemo(() => {
        return filterByPaymentType(paymentMethodsData, filters?.paymentType);
    }, [filters?.paymentType]);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, filters?.gateway);
    }, [filters?.gateway]);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Refunds Overview"
                description="Track refund count, total refund amount, and average refund value by reason. Monitor refund trends to identify product issues, service gaps, and opportunities to reduce refund rates through improved customer experience."
            />

            <div className="stats-grid">
                <StatCard label="Total Refunds" value={formatNumber(1823)} trend={0.3} subMetric="this month" />
                <StatCard label="Refund Amount" value="$437.5K" trend={0.5} subMetric="total refunded" />
                <StatCard label="Avg Refund" value="$240" trend={0.2} subMetric="per refund" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Refund Trend ({filters?.timeRange || '30 days'})</h3>
                <GoogleLineChart
                    data={filteredTrend}
                    lines={[
                        { dataKey: 'count', color: '#6C43E0', name: 'Refund Count' }
                    ]}
                    xKey="date"
                    height={300}
                />
            </div>

            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Refunds by Payment Method</h3>
                    <GooglePieChart data={filteredPaymentMethods} dataKey="percentage" nameKey="method" height={300} />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Refunds by Gateway</h3>
                    <GoogleBarChart
                        data={filteredGateways}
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
