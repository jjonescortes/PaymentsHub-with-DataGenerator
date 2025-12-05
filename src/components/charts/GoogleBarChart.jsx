import React, { useEffect, useRef, useState } from 'react';
import './Charts.css';

export default function GoogleBarChart({
    data,
    series = [], // Array of { dataKey, color, name }
    dataKey = 'value', // Fallback for single series
    xKey = 'name',
    color = '#6C43E0', // Fallback for single series
    height = 300,
    layout = 'vertical', // 'vertical' or 'horizontal'
    stacked = false
}) {
    const chartRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Load Google Charts
        if (window.google && window.google.charts) {
            window.google.charts.load('current', { packages: ['corechart'] });
            window.google.charts.setOnLoadCallback(() => setIsLoaded(true));
        }
    }, []);

    useEffect(() => {
        if (!isLoaded || !data || data.length === 0 || !chartRef.current) return;

        drawChart();
    }, [isLoaded, data, dataKey, xKey, color, layout, series, stacked]);

    const drawChart = () => {
        // Prepare data for Google Charts
        // If series is provided, use it. Otherwise use single dataKey/color
        const activeSeries = series.length > 0
            ? series
            : [{ dataKey, color, name: dataKey }];

        const headers = [xKey, ...activeSeries.map(s => s.name || s.dataKey)];

        const rows = data.map(row => {
            return [
                row[xKey],
                ...activeSeries.map(s => row[s.dataKey] || 0)
            ];
        });

        const dataTable = window.google.visualization.arrayToDataTable([headers, ...rows]);

        // Chart options
        const options = {
            height: height,
            backgroundColor: 'transparent',
            colors: activeSeries.map(s => s.color),
            legend: {
                position: activeSeries.length > 1 ? 'bottom' : 'none',
                textStyle: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-light').trim(),
                    fontSize: 12
                }
            },
            hAxis: {
                textStyle: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-light').trim(),
                    fontSize: 12
                },
                gridlines: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-grid').trim()
                },
                // Intelligent tick calculation for readability
                ...(layout === 'vertical' && data.length > 15 && {
                    showTextEvery: Math.ceil(data.length / 8)
                })
            },
            vAxis: {
                textStyle: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-light').trim(),
                    fontSize: 12
                },
                gridlines: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-grid').trim()
                },
                // For horizontal bar charts, apply same logic to vAxis
                ...(layout === 'horizontal' && data.length > 15 && {
                    showTextEvery: Math.ceil(data.length / 8)
                })
            },
            chartArea: {
                width: layout === 'vertical' ? '70%' : '80%',
                height: '70%'
            },
            tooltip: {
                textStyle: {
                    fontSize: 12
                }
            },
            bar: { groupWidth: '75%' },
            isStacked: stacked
        };

        // Use BarChart for vertical layout (Google Charts naming is confusing: BarChart is horizontal, ColumnChart is vertical)
        // Wait, standard Google Charts: BarChart is horizontal bars, ColumnChart is vertical bars.
        // My previous code said: layout === 'vertical' ? BarChart : ColumnChart. 
        // If layout is 'vertical' (meaning vertical bars), it should be ColumnChart.
        // If layout is 'horizontal' (meaning horizontal bars), it should be BarChart.
        // Let's fix this logic to be standard.
        // "Vertical" usually means vertical columns. "Horizontal" means horizontal bars.

        const ChartType = layout === 'horizontal'
            ? window.google.visualization.BarChart
            : window.google.visualization.ColumnChart;

        const chart = new ChartType(chartRef.current);
        chart.draw(dataTable, options);
    };

    return (
        <div className="chart-container">
            <div ref={chartRef} style={{ width: '100%', height: `${height}px` }} />
        </div>
    );
}
