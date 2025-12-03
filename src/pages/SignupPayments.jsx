import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import GoogleAreaChart from '../components/charts/GoogleAreaChart';
import GooglePieChart from '../components/charts/GooglePieChart';
import GoogleBarChart from '../components/charts/GoogleBarChart';
import { signupDeclineReasons, paymentMethodsData, authRateTrend, gatewayData } from '../data/mockData';
import FilterBar from '../components/ui/FilterBar';
import { formatCurrency, formatPercentage, formatNumber } from '../utils/formatters';
import { filterByTimeRange, filterByPaymentType, filterByGateway, adjustTrendData } from '../utils/filterData';
import './DetailPage.css';

export default function SignupPayments() {
    const navigate = useNavigate();

    // Local filter state
    const [filters, setFilters] = useState({
        timeRange: '30 days',
        paymentType: 'All Types',
        gateway: 'Any',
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
            name: 'paymentType',
            label: 'Payment Type',
            options: ['All Types', 'Credit Card', 'Debit Card', 'PayPal', 'Apple Pay', 'Google Pay']
        },
        {
            name: 'gateway',
            label: 'Gateway',
            options: ['Any', 'Stripe', 'Adyen', 'Braintree', 'PayPal']
        }
    ];

    // Apply filters to data
    const filteredTrend = useMemo(() => {
        const adjusted = adjustTrendData(authRateTrend, filters);
        return filterByTimeRange(adjusted, filters?.timeRange);
    }, [filters]);

    const filteredPaymentMethods = useMemo(() => {
        return filterByPaymentType(paymentMethodsData, filters?.paymentType);
    }, [filters?.paymentType]);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, filters?.gateway);
    }, [filters?.gateway]);

    // Calculate metrics from filtered data
    const totalSignups = 4567000;
    const successfulSignups = 4221000;
    const authRate = filteredTrend.length > 0
        ? filteredTrend.reduce((sum, d) => sum + d.value, 0) / filteredTrend.length
        : 92.4;
    const declineRate = 100 - authRate;

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Sign-up Payments"
                description="Overall authorization rates for new customer sign-ups. This metric tracks the success rate of initial payment attempts during the signup process, helping identify friction points in the customer acquisition funnel. A higher authorization rate indicates smoother onboarding and better payment method validation."
            />

            <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                config={filterConfig}
            />

            <div className="stats-grid">
                <StatCard
                    label="Overall Auth Rate"
                    value={formatPercentage(authRate)}
                    trend={2.1}
                    subMetric="vs last period"
                />
                <StatCard
                    label="Successful Signups"
                    value={formatNumber(successfulSignups)}
                    trend={3.4}
                    subMetric={`${formatNumber(totalSignups)} total attempts`}
                />
                <StatCard
                    label="Decline Rate"
                    value={formatPercentage(declineRate)}
                    trend={-2.1}
                    subMetric={`${formatNumber(totalSignups - successfulSignups)} declined`}
                />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Authorization Rate Trend ({filters?.timeRange || '30 days'})</h3>
                <GoogleAreaChart
                    data={filteredTrend}
                    dataKey="value"
                    xKey="date"
                    color="#6C43E0"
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
                        color="#6C43E0"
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
                                <th className="text-right">Impact</th>
                            </tr>
                        </thead>
                        <tbody>
                            {signupDeclineReasons.map((reason) => (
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
                                    <td className="text-right">
                                        <div className="volume-bar">
                                            <div
                                                className="volume-fill"
                                                style={{ width: `${reason.percentage * 2}%` }}
                                            ></div>
                                        </div>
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
