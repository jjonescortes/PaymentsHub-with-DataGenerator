import React from 'react';
import { AreaChart as RechartsAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CHART_COLORS } from '../../data/constants';
import './Charts.css';

export default function AreaChart({ data, dataKey, dataKeys, xKey = 'date', color = CHART_COLORS[0], colors, height = 300, stacked = false }) {
    // If multiple dataKeys provided, render stacked area chart
    if (dataKeys && dataKeys.length > 0) {
        return (
            <div className="chart-container">
                <ResponsiveContainer width="100%" height={height}>
                    <RechartsAreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            {dataKeys.map((key, index) => (
                                <linearGradient key={key} id={`gradient-${key}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={colors ? colors[index] : CHART_COLORS[index]} stopOpacity={0.3} />
                                    <stop offset="95%" stopColor={colors ? colors[index] : CHART_COLORS[index]} stopOpacity={0} />
                                </linearGradient>
                            ))}
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-grid)" />
                        <XAxis
                            dataKey={xKey}
                            stroke="var(--color-text-light)"
                            style={{ fontSize: '0.875rem' }}
                        />
                        <YAxis
                            stroke="var(--color-text-light)"
                            style={{ fontSize: '0.875rem' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--color-card)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                boxShadow: 'var(--shadow-lg)',
                            }}
                        />
                        <Legend wrapperStyle={{ fontSize: '0.875rem' }} />
                        {dataKeys.map((key, index) => (
                            <Area
                                key={key}
                                type="monotone"
                                dataKey={key}
                                stackId={stacked ? "1" : undefined}
                                stroke={colors ? colors[index] : CHART_COLORS[index]}
                                strokeWidth={2}
                                fillOpacity={1}
                                fill={`url(#gradient-${key})`}
                            />
                        ))}
                    </RechartsAreaChart>
                </ResponsiveContainer>
            </div>
        );
    }

    // Single area chart
    return (
        <div className="chart-container">
            <ResponsiveContainer width="100%" height={height}>
                <RechartsAreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-grid)" />
                    <XAxis
                        dataKey={xKey}
                        stroke="var(--color-text-light)"
                        style={{ fontSize: '0.875rem' }}
                    />
                    <YAxis
                        stroke="var(--color-text-light)"
                        style={{ fontSize: '0.875rem' }}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--color-card)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-lg)',
                        }}
                    />
                    <Area
                        type="monotone"
                        dataKey={dataKey}
                        stroke={color}
                        strokeWidth={2}
                        fillOpacity={1}
                        fill={`url(#gradient-${dataKey})`}
                    />
                </RechartsAreaChart>
            </ResponsiveContainer>
        </div>
    );
}
