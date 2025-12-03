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
    recoveredActivityTransactions,
    countriesData,
    accountUpdaterMetrics
} from '../data/mockData';
import { formatNumber } from '../utils/formatters';
import { filterByTimeRange, filterByPaymentType, filterByGateway, adjustTrendData } from '../utils/filterData';
import { COLORS, CHART_COLORS } from '../data/constants';
import './DetailPage.css';

export function ScaChallenges() {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        return filterByTimeRange(scaTrend, '30 days');
    }, []);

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
                <h3 className="chart-title">SCA Challenge Trend (30 days)</h3>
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

export function PaymentRetries() {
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

export function Tokenization() {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        return filterByTimeRange(tokenizationMigrationTrend, '6 months');
    }, []);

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
                <h3 className="chart-title">Tokenization Migration Trend (6 months)</h3>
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

export function AccountUpdater({ customData }) {
    const navigate = useNavigate();

    const metrics = customData?.accountUpdaterMetrics || accountUpdaterMetrics;

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Account Updater"
                description="Track account updater requests, successful updates, and transaction outcomes. Proactive card updates reduce involuntary churn and improve recurring payment success rates by keeping payment methods current."
            />

            <div className="stats-grid">
                <StatCard
                    label="Total Account Updater Requests"
                    value={formatNumber(metrics.totalRequests)}
                    trend={8.2}
                    subMetric="processed this month"
                />
                <StatCard
                    label="Successful Transactions After Update"
                    value={formatNumber(metrics.successfulTransactionsAfterUpdate)}
                    trend={12.5}
                    subMetric="total successful"
                />
            </div>

            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Account Updater Responses</h3>
                    <GooglePieChart
                        data={metrics.responsesBreakdown}
                        dataKey="value"
                        nameKey="name"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Account Updater Status</h3>
                    <GooglePieChart
                        data={metrics.statusBreakdown}
                        dataKey="value"
                        nameKey="name"
                        height={300}
                    />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Transactions After Successful Updates</h3>
                    <GooglePieChart
                        data={metrics.transactionStatusAfterUpdate}
                        dataKey="value"
                        nameKey="name"
                        height={300}
                    />
                </div>
            </div>
        </div>
    );
}

export function RecoveredRevenue({ customData }) {
    const navigate = useNavigate();

    const filteredComparison = useMemo(() => {
        return recoveredRevenueComparison;
    }, []);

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
                <StatCard
                    label="Account Updater Revenue"
                    value="$550K"
                    trend={14.2}
                    subMetric="click to view transactions"
                    onClick={() => navigate('/metrics/recovered-activity?source=Account Updater')}
                />
                <StatCard
                    label="Intelligent Retries Revenue"
                    value="$1.3M"
                    trend={18.5}
                    subMetric="click to view transactions"
                    onClick={() => navigate('/metrics/recovered-activity?source=Intelligent Retries')}
                />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Recovered Revenue by Source (12 months)</h3>
                <GoogleLineChart
                    data={recoveryBreakdownOverTime}
                    lines={[
                        { dataKey: 'Account Updater', color: CHART_COLORS[0], name: 'Account Updater' },
                        { dataKey: 'Expired Card Management', color: CHART_COLORS[1], name: 'Expired Card Management' },
                        { dataKey: 'Intelligent Retries', color: CHART_COLORS[2], name: 'Intelligent Retries' },
                        { dataKey: 'Customer Updates', color: CHART_COLORS[3], name: 'Customer Updates (Dunning)' },
                        { dataKey: 'Backup Payment Method', color: CHART_COLORS[4], name: 'Backup Payment Method' },
                        { dataKey: 'External Recovery', color: CHART_COLORS[5], name: 'External Recovery' }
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

export function FraudProtection() {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        const adjusted = adjustTrendData(fraudTrendData, {});
        return filterByTimeRange(adjusted, '1 year');
    }, []);

    const filteredPaymentMethods = useMemo(() => {
        return filterByPaymentType(paymentMethodsData, 'All Types');
    }, []);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, 'Any');
    }, []);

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
                <h3 className="chart-title">Fraud Blocks Trend (1 year)</h3>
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

export function Chargebacks() {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        const adjusted = adjustTrendData(chargebackTrendData, {});
        return filterByTimeRange(adjusted, '6 months');
    }, []);

    const filteredPaymentMethods = useMemo(() => {
        return filterByPaymentType(paymentMethodsData, 'All Types');
    }, []);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, 'Any');
    }, []);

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
                <h3 className="chart-title">Chargeback Trend (6 months)</h3>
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

export function Refunds() {
    const navigate = useNavigate();

    const filteredTrend = useMemo(() => {
        const adjusted = adjustTrendData(refundTrendData, {});
        return filterByTimeRange(adjusted, '30 days');
    }, []);

    const filteredPaymentMethods = useMemo(() => {
        return filterByPaymentType(paymentMethodsData, 'All Types');
    }, []);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, 'Any');
    }, []);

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
                <h3 className="chart-title">Refund Trend (30 days)</h3>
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

export function RecoveredActivity() {
    const navigate = useNavigate();

    // Get source filter from URL query params
    const searchParams = new URLSearchParams(window.location.search);
    const sourceFilter = searchParams.get('source');

    // Filter transactions by source
    const filteredTransactions = useMemo(() => {
        if (!sourceFilter) return recoveredActivityTransactions;
        return recoveredActivityTransactions.filter(txn => txn.recoveryMethod === sourceFilter);
    }, [sourceFilter]);

    // Calculate summary stats
    const summaryStats = useMemo(() => {
        const successful = filteredTransactions.filter(t => t.status === 'Successful');
        const totalAmount = successful.reduce((sum, t) => sum + t.amount, 0);
        const avgAmount = successful.length > 0 ? totalAmount / successful.length : 0;

        return {
            totalTransactions: filteredTransactions.length,
            successfulCount: successful.length,
            totalRecovered: totalAmount,
            avgRecovered: avgAmount,
            successRate: filteredTransactions.length > 0 ? (successful.length / filteredTransactions.length * 100) : 0
        };
    }, [filteredTransactions]);

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/metrics/recovered-revenue')}>
                <ArrowLeft size={20} />
                <span>Back to Recovered Revenue</span>
            </button>

            <PageHeader
                title={sourceFilter ? `${sourceFilter} - Recovery Activity` : 'All Recovery Activity'}
                description="Detailed view of all recovered revenue transactions including status, amounts, and recovery methods used to successfully recapture at-risk revenue."
            />

            <div className="stats-grid">
                <StatCard
                    label="Total Transactions"
                    value={formatNumber(summaryStats.totalTransactions)}
                    subMetric="recovery attempts"
                />
                <StatCard
                    label="Successful Recoveries"
                    value={formatNumber(summaryStats.successfulCount)}
                    trend={summaryStats.successRate}
                    subMetric={`${summaryStats.successRate.toFixed(1)}% success rate`}
                />
                <StatCard
                    label="Total Recovered"
                    value={`$${formatNumber(summaryStats.totalRecovered)}`}
                    trend={8.3}
                    subMetric="revenue recovered"
                />
                <StatCard
                    label="Avg Recovery"
                    value={`$${formatNumber(Math.round(summaryStats.avgRecovered))}`}
                    subMetric="per successful transaction"
                />
            </div>

            <div className="table-section">
                <h3 className="table-title">Recovery Transactions</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Date</th>
                                <th>Customer ID</th>
                                <th>Recovery Method</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Original Issue</th>
                                <th>Attempts</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map(txn => (
                                <tr key={txn.id}>
                                    <td className="font-medium">{txn.id}</td>
                                    <td>{new Date(txn.date).toLocaleDateString()}</td>
                                    <td>{txn.customerId}</td>
                                    <td>{txn.recoveryMethod}</td>
                                    <td>${formatNumber(txn.amount)}</td>
                                    <td>
                                        <Badge
                                            text={txn.status}
                                            type={txn.status === 'Successful' ? 'success' : txn.status === 'Pending' ? 'warning' : 'danger'}
                                        />
                                    </td>
                                    <td>{txn.originalFailureReason}</td>
                                    <td>{txn.attemptsCount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
