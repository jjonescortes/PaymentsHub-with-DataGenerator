import React from 'react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CHART_COLORS } from '../../data/constants';
import './Charts.css';

export default function LineChart({
    data,
    lines = [], // Array of { dataKey, color, name }
    xKey = 'date',
    height = 300
}) {
    return (
        <div className="chart-container">
            <ResponsiveContainer width="100%" height={height}>
                <RechartsLineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
                    {lines.length > 1 && (
                        <Legend
                            wrapperStyle={{ fontSize: '0.875rem' }}
                        />
                    )}
                    {lines.map((line, index) => (
                        <Line
                            key={line.dataKey}
                            type="monotone"
                            dataKey={line.dataKey}
                            stroke={line.color || CHART_COLORS[index]}
                            strokeWidth={2}
                            name={line.name || line.dataKey}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    ))}
                </RechartsLineChart>
            </ResponsiveContainer>
        </div>
    );
}
