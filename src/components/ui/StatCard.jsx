import React from 'react';
import Card from './Card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatCard.css';

export default function StatCard({ label, value, trend, subMetric, icon: Icon, onClick, links }) {
    const trendDirection = trend > 0 ? 'up' : 'down';
    const trendColor = trend > 0 ? 'success' : 'danger';

    return (
        <Card className={`stat-card ${onClick ? 'stat-card-clickable' : ''}`} onClick={onClick}>
            <div className="stat-card-label">{label}</div>

            <div className="stat-card-value">{value}</div>

            {subMetric && (
                <div className="stat-card-submetric">{subMetric}</div>
            )}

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

            {links && links.length > 0 && (
                <div className="stat-card-links">
                    {links.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            className="stat-card-link"
                            onClick={(e) => {
                                if (link.onClick) {
                                    e.preventDefault();
                                    link.onClick();
                                }
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </Card>
    );
}
