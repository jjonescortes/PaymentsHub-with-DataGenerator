import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import GoogleLineChart from '../components/charts/GoogleLineChart';
import GoogleAreaChart from '../components/charts/GoogleAreaChart';
import './DetailPage.css';

export default function DunningRecoveryDetail() {
    const navigate = useNavigate();

    // Mock data for Dunning Recovery based on the provided image
    const dunningRecoveryRate = {
        rate: 34.25,
        recovered: 40829,
        total: 119210,
        trend: -11
    };

    // Line chart data for Dunning Recovery Rate over time
    const dunningTrendData = Array.from({ length: 13 }, (_, i) => {
        const months = ['November', 'December', 'January \'25', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November'];
        return {
            month: months[i],
            yourRate: 34 + (Math.random() - 0.5) * 4,
            benchmarkMedian: 36 + (Math.random() - 0.5) * 3,
            benchmarkLowest: 30 + (Math.random() - 0.5) * 2,
            benchmarkHighest: 38 + (Math.random() - 0.5) * 2
        };
    });

    // Area chart data for invoice counts over time
    const invoiceCountData = Array.from({ length: 12 }, (_, i) => {
        const months = ['November', 'December', 'January \'25', 'February', 'March', 'April', 'May \\nMonth', 'June', 'July', 'August', 'September', 'October', 'November'];
        const baseCount = 50;
        return {
            month: months[i],
            count: baseCount + Math.floor((Math.random() - 0.5) * 15)
        };
    });

    return (
        <div className="detail-page">
            <button className="back-button" onClick={() => navigate('/')}>
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <PageHeader
                title="Dunning Recovery"
                description="What percentage of renewal invoices entered dunning and were recovered?"
            />

            {/* Row 1: Dunning Recovery Rate Metric */}
            <div className="stats-grid">
                <StatCard
                    label="Dunning Recovery Rate"
                    value={`${dunningRecoveryRate.rate.toFixed(2)}%`}
                    trend={dunningRecoveryRate.trend}
                    subMetric={`${dunningRecoveryRate.recovered.toLocaleString()} invoices recovered of ${dunningRecoveryRate.total.toLocaleString()} invoices that were in dunning`}
                />

                <div className="chart-section" style={{ gridColumn: 'span 2' }}>
                    <h3 className="chart-title">Dunning Recovery Rate</h3>
                    <GoogleLineChart
                        data={dunningTrendData}
                        lines={[
                            { dataKey: 'yourRate', color: '#1a73e8', name: 'Your Rate' },
                            { dataKey: 'benchmarkMedian', color: '#666666', name: 'Benchmark Median' },
                            { dataKey: 'benchmarkLowest', color: '#999999', name: 'Benchmark Lowest Quartile' },
                            { dataKey: 'benchmarkHighest', color: '#333333', name: 'Benchmark Highest Quartile' }
                        ]}
                        xKey="month"
                        height={300}
                    />
                </div>
            </div>

            {/* Row 2: Dunning Invoices Count Over Time */}
            <div className="chart-section">
                <h3 className="chart-title">Dunning Invoices</h3>
                <GoogleAreaChart
                    data={invoiceCountData}
                    dataKeys={['count']}
                    xKey="month"
                    colors={['#a881d4']}
                    stacked={false}
                    height={350}
                />
            </div>

            {/* Row 3: Percentile Ranking */}
            <div className="stats-grid">
                <StatCard
                    label="Dunning Recovery Rate Percentile"
                    value="46th"
                    trend={-11}
                    subMetric="Among merchants in your industry during the selected date range"
                />
            </div>
        </div>
    );
}
