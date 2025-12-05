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
    countriesData,
    accountUpdaterTypeData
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
                    xKey="attempt"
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

            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Update Type Distribution</h3>
                    <GooglePieChart
                        data={accountUpdaterTypeData}
                        dataKey="percentage"
                        nameKey="type"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Update Breakdown</h3>
                    <GoogleBarChart
                        data={accountUpdaterTypeData}
                        dataKey="count"
                        xKey="type"
                        color="#6C43E0"
                        height={300}
                        layout="horizontal"
                    />
                </div>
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
                <StatCard label="Total Recovered Revenue" value="$8.2M" trend={4.5} subMetric="last 12 months" />
                <StatCard label="Account Updater" value="$2.8M" trend={3.2} subMetric="total recovered" link="/metrics/recovery/account-updater" />
                <StatCard label="Intelligent Retries" value="$4.1M" trend={2.7} subMetric="total recovered" link="/metrics/recovery/intelligent-retries" />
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

// Tertiary dashboards for Recovery Reasons
export function AccountUpdaterRecovery({ filters }) {
    const navigate = useNavigate();

    // Sample event data
    const recoveryEvents = [
        { id: 'AU-2024-001', customerName: 'John Smith', oldCard: '****4532', newCard: '****7891', amount: '$129.99', date: '2024-12-01', status: 'Recovered' },
        { id: 'AU-2024-002', customerName: 'Sarah Johnson', oldCard: '****3421', newCard: '****5643', amount: '$249.00', date: '2024-12-01', status: 'Recovered' },
        { id: 'AU-2024-003', customerName: 'Mike Williams', oldCard: '****7654', newCard: '****2109', amount: '$89.50', date: '2024-11-30', status: 'Recovered' },
        { id: 'AU-2024-004', customerName: 'Emily Davis', oldCard: '****9876', newCard: '****4321', amount: '$179.99', date: '2024-11-30', status: 'Recovered' },
        { id: 'AU-2024-005', customerName: 'David Brown', oldCard: '****1234', newCard: '****8765', amount: '$299.00', date: '2024-11-29', status: 'Recovered' },
    ];

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/metrics/recovered-revenue')}>
                <ArrowLeft size={20} />
                <span>Back to Recovered Revenue</span>
            </button>

            <PageHeader
                title="Account Updater Recovery"
                description="Track revenue recovered through automated card updates. This includes cards that were automatically updated via the Account Updater service to prevent payment failures due to expired or replaced cards."
            />

            <div className="stats-grid">
                <StatCard label="Total Recovered" value="$2.8M" trend={3.2} subMetric="last 12 months" />
                <StatCard label="Recovery Rate" value="87.3%" trend={1.8} subMetric="success rate" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Account Updater Recovery Trend</h3>
                <GoogleLineChart
                    data={[
                        { month: 'Jan', amount: 210000 },
                        { month: 'Feb', amount: 225000 },
                        { month: 'Mar', amount: 240000 },
                        { month: 'Apr', amount: 235000 },
                        { month: 'May', amount: 245000 },
                        { month: 'Jun', amount: 255000 },
                        { month: 'Jul', amount: 250000 },
                        { month: 'Aug', amount: 260000 },
                        { month: 'Sep', amount: 270000 },
                        { month: 'Oct', amount: 265000 },
                        { month: 'Nov', amount: 275000 },
                        { month: 'Dec', amount: 280000 }
                    ]}
                    lines={[
                        { dataKey: 'amount', color: COLORS.primary, name: 'Recovered Amount' }
                    ]}
                    xKey="month"
                    height={300}
                />
            </div>

            <div className="table-section">
                <h3 className="table-title">Recent Recovery Events</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Event ID</th>
                                <th>Customer</th>
                                <th>Old Card</th>
                                <th>New Card</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recoveryEvents.map((event) => (
                                <tr key={event.id}>
                                    <td className="font-medium">{event.id}</td>
                                    <td>{event.customerName}</td>
                                    <td>{event.oldCard}</td>
                                    <td>{event.newCard}</td>
                                    <td>{event.amount}</td>
                                    <td>{event.date}</td>
                                    <td>
                                        <Badge variant="success" size="sm">{event.status}</Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function IntelligentRetriesRecovery({ filters }) {
    const navigate = useNavigate();

    // Sample event data
    const recoveryEvents = [
        { id: 'IR-2024-001', customerName: 'Alice Cooper', amount: '$199.99', attempts: 3, lastAttempt: '2024-12-02', status: 'Recovered' },
        { id: 'IR-2024-002', customerName: 'Bob Martinez', amount: '$149.50', attempts: 2, lastAttempt: '2024-12-02', status: 'Recovered' },
        { id: 'IR-2024-003', customerName: 'Carol White', amount: '$299.00', attempts: 4, lastAttempt: '2024-12-01', status: 'Recovered' },
        { id: 'IR-2024-004', customerName: 'Dan Thompson', amount: '$79.99', attempts: 2, lastAttempt: '2024-12-01', status: 'Recovered' },
        { id: 'IR-2024-005', customerName: 'Eve Anderson', amount: '$189.99', attempts: 3, lastAttempt: '2024-11-30', status: 'Recovered' },
    ];

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/metrics/recovered-revenue')}>
                <ArrowLeft size={20} />
                <span>Back to Recovered Revenue</span>
            </button>

            <PageHeader
                title="Intelligent Retries Recovery"
                description="Monitor revenue recovered through smart retry logic. This tracks payments that initially failed but were successfully recovered through optimized retry strategies based on decline codes and timing."
            />

            <div className="stats-grid">
                <StatCard label="Total Recovered" value="$4.1M" trend={2.7} subMetric="last 12 months" />
                <StatCard label="Recovery Rate" value="72.5%" trend={2.3} subMetric="success rate" />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Intelligent Retries Recovery Trend</h3>
                <GoogleLineChart
                    data={[
                        { month: 'Jan', amount: 320000 },
                        { month: 'Feb', amount: 335000 },
                        { month: 'Mar', amount: 350000 },
                        { month: 'Apr', amount: 340000 },
                        { month: 'May', amount: 360000 },
                        { month: 'Jun', amount: 370000 },
                        { month: 'Jul', amount: 365000 },
                        { month: 'Aug', amount: 380000 },
                        { month: 'Sep', amount: 390000 },
                        { month: 'Oct', amount: 385000 },
                        { month: 'Nov', amount: 400000 },
                        { month: 'Dec', amount: 410000 }
                    ]}
                    lines={[
                        { dataKey: 'amount', color: COLORS.primary, name: 'Recovered Amount' }
                    ]}
                    xKey="month"
                    height={300}
                />
            </div>

            <div className="table-section">
                <h3 className="table-title">Recent Recovery Events</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Event ID</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Retry Attempts</th>
                                <th>Last Attempt</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recoveryEvents.map((event) => (
                                <tr key={event.id}>
                                    <td className="font-medium">{event.id}</td>
                                    <td>{event.customerName}</td>
                                    <td>{event.amount}</td>
                                    <td>{event.attempts}</td>
                                    <td>{event.lastAttempt}</td>
                                    <td>
                                        <Badge variant="success" size="sm">{event.status}</Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
