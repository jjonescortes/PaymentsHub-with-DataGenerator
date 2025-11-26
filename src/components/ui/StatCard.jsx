import React from 'react';
import Card from './Card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatCard.css';

export default function StatCard({ label, value, trend, subMetric, icon: Icon }) {
    const trendDirection = trend > 0 ? 'up' : 'down';
    const trendColor = trend > 0 ? 'success' : 'danger';

    return (
        <Card className="stat-card">
            <div className="stat-card-header">
                {Icon && <Icon className="stat-card-icon" size={20} />}
                <span className="stat-card-label">{label}</span>
            </div>

            <div className="stat-card-value">{value}</div>

            {trend !== undefined && (
                <div className={`stat-card-trend stat-card-trend-${trendColor}`}>
                    {trendDirection === 'up' ? (
                        <TrendingUp size={16} />
                    ) : (
                        <TrendingDown size={16} />
                    )}
                    <span>{Math.abs(trend).toFixed(1)}%</span>
                </div>
            )}

            {subMetric && (
                <div className="stat-card-submetric">{subMetric}</div>
            )}
        </Card>
    );
}
