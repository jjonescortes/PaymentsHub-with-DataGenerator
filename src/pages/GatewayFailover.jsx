import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import { gatewayData, incidentsData, gatewayResponseTrends } from '../data/mockData';
import { formatNumber, formatDuration, getRelativeTime } from '../utils/formatters';
import { filterByTimeRange, filterByGateway } from '../utils/filterData';
import './DetailPage.css';

export default function GatewayFailover({ filters }) {
    const navigate = useNavigate();

    // Apply filters
    const filteredTrend = useMemo(() => {
        return filterByTimeRange(gatewayResponseTrends, filters?.timeRange);
    }, [filters?.timeRange]);

    const filteredGateways = useMemo(() => {
        return filterByGateway(gatewayData, filters?.gateway);
    }, [filters?.gateway]);

    const overallSuccessRate = 96.4;
    const avgResponseTime = 252;
    const totalIncidents = incidentsData.length;

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Gateway Failover & Performance"
                description="Monitor payment gateway health, response times, and incident tracking. This dashboard provides real-time visibility into gateway performance metrics, helping identify degradation before it impacts customers. Track p95 latency, success rates, and incident resolution times to maintain optimal payment processing."
            />

            <div className="stats-grid">
                <StatCard
                    label="Overall Success Rate"
                    value={`${overallSuccessRate}%`}
                    trend={0.3}
                    subMetric="across all gateways"
                />
                <StatCard
                    label="Avg Response Time"
                    value={`${avgResponseTime}ms`}
                    trend={-2.1}
                    subMetric="weighted average"
                />
                <StatCard
                    label="Incidents Count"
                    value={formatNumber(totalIncidents)}
                    trend={-15.4}
                    subMetric="last 7 days"
                />
            </div>

            <div className="chart-section">
                <h3 className="chart-title">Gateway Response Times ({filters?.timeRange || '24 hours'})</h3>
                <GoogleLineChart
                    data={filteredTrend}
                    lines={[
                        { dataKey: 'stripe', color: '#6C43E0', name: 'Stripe' },
                        { dataKey: 'adyen', color: '#10b981', name: 'Adyen' },
                        { dataKey: 'braintree', color: '#f59e0b', name: 'Braintree' }
                    ]}
                    xKey="hour"
                    height={300}
                />
            </div>

            <div className="table-section">
                <h3 className="table-title">Gateway Performance</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Gateway</th>
                                <th>Response Time</th>
                                <th>p95 Latency</th>
                                <th>Success Rate</th>
                                <th>Volume</th>
                                <th>Transactions</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredGateways.map((gateway) => (
                                <tr key={gateway.name}>
                                    <td className="font-medium">{gateway.name}</td>
                                    <td>{formatDuration(gateway.responseTime)}</td>
                                    <td>{formatDuration(gateway.p95Latency)}</td>
                                    <td>{gateway.successRate.toFixed(1)}%</td>
                                    <td>${(gateway.volume / 1000000).toFixed(1)}M</td>
                                    <td>{formatNumber(gateway.transactions)}</td>
                                    <td>
                                        <Badge
                                            variant={gateway.status === 'Healthy' ? 'success' : 'warning'}
                                            size="sm"
                                        >
                                            {gateway.status}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="table-section" style={{ marginTop: 'var(--spacing-2xl)' }}>
                <h3 className="table-title">Recent Incidents</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Gateway</th>
                                <th>Type</th>
                                <th>Severity</th>
                                <th>Started</th>
                                <th>Duration</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {incidentsData.map((incident) => (
                                <tr key={incident.id}>
                                    <td className="font-medium">{incident.gateway}</td>
                                    <td>{incident.type}</td>
                                    <td>
                                        <Badge
                                            variant={incident.severity === 'warning' ? 'warning' : 'info'}
                                            size="sm"
                                        >
                                            {incident.severity}
                                        </Badge>
                                    </td>
                                    <td>{getRelativeTime(incident.timestamp)}</td>
                                    <td>{formatDuration(incident.duration)}</td>
                                    <td>
                                        <Badge variant="success" size="sm">
                                            Resolved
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
