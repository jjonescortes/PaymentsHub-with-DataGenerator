import React from 'react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CHART_COLORS } from '../../data/constants';
import './Charts.css';

export default function BarChart({
    data,
    dataKey,
    xKey = 'name',
    color = CHART_COLORS[0],
    colors,
    height = 300,
    layout = 'vertical',
    showGrid = true
}) {
    return (
        <div className="chart-container">
            <ResponsiveContainer width="100%" height={height}>
                <RechartsBarChart
                    data={data}
                    layout={layout}
                    margin={{ top: 10, right: 30, left: layout === 'vertical' ? 100 : 0, bottom: 20 }}
                >
                    {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="var(--color-grid)" />}

                    {layout === 'vertical' ? (
                        <>
                            <XAxis
                                type="number"
                                stroke="var(--color-text-light)"
                                style={{ fontSize: '0.875rem' }}
                            />
                            <YAxis
                                type="category"
                                dataKey={xKey}
                                stroke="var(--color-text-light)"
                                style={{ fontSize: '0.875rem' }}
                                width={90}
                            />
                        </>
                    ) : (
                        <>
                            <XAxis
                                dataKey={xKey}
                                stroke="var(--color-text-light)"
                                style={{ fontSize: '0.875rem' }}
                            />
                            <YAxis
                                stroke="var(--color-text-light)"
                                style={{ fontSize: '0.875rem' }}
                            />
                        </>
                    )}

                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--color-card)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-lg)',
                        }}
                    />

                    <Bar dataKey={dataKey} radius={[4, 4, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={colors ? colors[index % colors.length] : color}
                            />
                        ))}
                    </Bar>
                </RechartsBarChart>
            </ResponsiveContainer>
        </div>
    );
}
