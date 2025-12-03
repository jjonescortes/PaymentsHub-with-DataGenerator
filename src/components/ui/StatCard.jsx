import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import { Triangle, ChevronRight } from 'lucide-react';
import './StatCard.css';

export default function StatCard({ label, value, trend, subMetric, icon: Icon, link }) {
    const navigate = useNavigate();
    const trendDirection = trend > 0 ? 'up' : 'down';
    const trendColor = trend > 0 ? 'success' : 'danger';

    const handleLinkClick = () => {
        if (link) {
            navigate(link);
        }
    };

    return (
        <Card className="stat-card">
            <div className="stat-card-header">
                {Icon && <Icon className="stat-card-icon" size={20} />}
                <span className="stat-card-label">{label}</span>
            </div>

            <div className="stat-card-value">{value}</div>

            {trend !== undefined && (
                <div className={`stat-card-trend stat-card-trend-${trendColor}`}>
                    <Triangle
                        size={12}
                        fill="currentColor"
                        className={`stat-card-trend-triangle ${trendDirection === 'down' ? 'flip' : ''}`}
                    />
                    <span>{Math.abs(trend).toFixed(1)}%</span>
                </div>
            )}

            {subMetric && (
                <div className="stat-card-submetric">{subMetric}</div>
            )}

            {link && (
                <div className="stat-card-link" onClick={handleLinkClick}>
                    <span>View Details</span>
                    <ChevronRight size={16} />
                </div>
            )}
        </Card>
    );
}
