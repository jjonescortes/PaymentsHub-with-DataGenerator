import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import GoogleAreaChart from '../components/charts/GoogleAreaChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import { recurringDeclineReasons, renewalTrend, paymentMethodsData, gatewayData } from '../data/mockData';
import FilterBar from '../components/ui/FilterBar';
import { formatCurrency, formatPercentage, formatNumber } from '../utils/formatters';
import { filterByTimeRange, filterByPaymentType, filterByGateway, adjustTrendData } from '../utils/filterData';
import './DetailPage.css';

export default function RecurringPayments() {
    const navigate = useNavigate();

    // Local filter state
    const [filters, setFilters] = useState({
        timeRange: '30 days',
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
        }
    ];

    const filteredTrend = useMemo(() => {
        const adjusted = adjustTrendData(renewalTrend, filters);
        return filterByTimeRange(adjusted, filters?.timeRange);
    }, [filters]);

    const filteredPaymentMethods = useMemo(() => {
        return filterByPaymentType(paymentMethodsData, filters?.paymentType);
    }, [filters?.paymentType]);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, filters?.gateway);
    }, [filters?.gateway]);

    // Calculate metrics
    const totalRenewals = 3890000;
    const successfulRenewals = 3489000;
    const authRate = filteredTrend.length > 0
        ? filteredTrend.reduce((sum, d) => sum + d.value, 0) / filteredTrend.length
        : 89.7;
    const churnRate = 100 - authRate;

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Recurring Payments"
                description="Renewal authorization rates for subscription payments. Monitor the health of your recurring revenue stream by tracking success rates of scheduled payments. High renewal rates indicate healthy customer retention and effective payment processing."
            />

            <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                config={filterConfig}
            />

            <div className="stats-grid">
                <StatCard
                    label="Renewal Auth Rate"
                    value={formatPercentage(authRate)}
                    trend={1.8}
                    subMetric="vs last period"
                />
                <StatCard
                    label="Successful Renewals"
                    value={formatNumber(successfulRenewals)}
                    trend={4.2}
                    subMetric={`${formatNumber(totalRenewals)} total attempts`}
                />
                <StatCard
                    label="Churn Rate"
                    value={formatPercentage(churnRate)}
                    trend={-0.5}
                    subMetric="involuntary churn"
                />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Renewal Success Trend ({filters?.timeRange || '30 days'})</h3>
                <GoogleAreaChart
                    data={filteredTrend}
                    dataKey="value"
                    xKey="date"
                    color="#10b981"
                    height={300}
                />
            </div>

            <div className="distribution-section">
                <div className="chart-column">
                    <h3 className="chart-title">Payment Method Distribution</h3>
                    <GooglePieChart data={filteredPaymentMethods} dataKey="percentage" nameKey="method" height={300} />
                </div>
                <div className="chart-column">
                    <h3 className="chart-title">Gateway Success Rates</h3>
                    <GoogleBarChart
                        data={filteredGateways}
                        dataKey="successRate"
                        xKey="name"
                        color="#10b981"
                        height={300}
                        layout="vertical"
                    />
                </div>
            </div>

            <div className="table-section">
                <h3 className="table-title">Decline Reasons</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Reason</th>
                                <th>Type</th>
                                <th>Count</th>
                                <th>Percentage</th>
                                <th>Volume</th>
                                <th>Retryable</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recurringDeclineReasons.map((reason) => (
                                <tr key={reason.reason}>
                                    <td className="font-medium">{reason.reason}</td>
                                    <td>
                                        <Badge variant={reason.type === 'hard' ? 'danger' : 'warning'} size="sm">
                                            {reason.type === 'hard' ? 'Hard' : 'Soft'}
                                        </Badge>
                                    </td>
                                    <td>{formatNumber(reason.count)}</td>
                                    <td>{formatPercentage(reason.percentage)}</td>
                                    <td>{formatCurrency(reason.volume, true)}</td>
                                    <td>
                                        <Badge variant={reason.retryable ? 'success' : 'secondary'} size="sm">
                                            {reason.retryable ? 'Yes' : 'No'}
                                        </Badge>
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
