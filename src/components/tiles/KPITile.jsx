import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import * as Icons from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { formatCurrency, formatPercentage, formatNumber, abbreviateNumber } from '../../utils/formatters';
import './KPITile.css';

export default function KPITile({
    icon,
    label,
    value,
    trend,
    status,
    subMetric,
    link,
    inverse = false
}) {
    const navigate = useNavigate();
    const Icon = Icons[icon];

    const handleClick = () => {
        if (link) {
            navigate(link);
        }
    };

    // Format the main value based on type
    const formatValue = (val) => {
        if (typeof val === 'number') {
            if (val > 1000000) {
                return formatCurrency(val, true);
            } else if (val > 100) {
                return formatNumber(val);
            } else {
                return formatPercentage(val);
            }
        }
        return val;
    };

    // Determine trend color
    const getTrendColor = () => {
        if (trend === undefined) return null;
        const isPositive = trend > 0;
        if (inverse) {
            return isPositive ? 'danger' : 'success';
        }
        return isPositive ? 'success' : 'danger';
    };

    const trendColor = getTrendColor();

    return (
        <Card className="kpi-tile" hover onClick={handleClick}>
            <div className="kpi-tile-header">
                {Icon && <Icon className="kpi-tile-icon" size={20} />}
                <span className="kpi-tile-label">{label}</span>
            </div>

            <div className="kpi-tile-value">{formatValue(value)}</div>

            <div className="kpi-tile-indicator">
                {trend !== undefined && (
                    <div className={`kpi-tile-trend kpi-tile-trend-${trendColor}`}>
                        {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        <span>{trend > 0 ? '+' : ''}{trend.toFixed(1)}%</span>
                    </div>
                )}

                {status && (
                    <Badge variant={status === 'Healthy' ? 'success' : 'warning'} size="sm">
                        {status}
                    </Badge>
                )}
            </div>

            {subMetric && (
                <div className="kpi-tile-submetric">{subMetric}</div>
            )}

            <div className="kpi-tile-divider"></div>

            <div className="kpi-tile-link">
                <span>View Details</span>
                <ChevronRight size={16} />
            </div>
        </Card>
    );
}
