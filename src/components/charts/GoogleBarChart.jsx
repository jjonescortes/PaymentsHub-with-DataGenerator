import React, { useEffect, useRef, useState } from 'react';
import './Charts.css';

export default function GoogleBarChart({
    data,
    dataKey = 'value',
    xKey = 'name',
    color = '#6C43E0',
    height = 300,
    layout = 'vertical' // 'vertical' or 'horizontal'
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
    }, [isLoaded, data, dataKey, xKey, color, layout]);

    const drawChart = () => {
        // Prepare data for Google Charts
        const rows = data.map(row => [row[xKey], row[dataKey] || 0]);
        const dataTable = window.google.visualization.arrayToDataTable([
            [xKey, dataKey],
            ...rows
        ]);

        // Chart options
        const options = {
            height: height,
            backgroundColor: 'transparent',
            colors: [color],
            legend: { position: 'none' },
            hAxis: {
                textStyle: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-light').trim(),
                    fontSize: 14
                },
                gridlines: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-grid').trim()
                }
            },
            vAxis: {
                textStyle: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-light').trim(),
                    fontSize: 14
                },
                gridlines: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-grid').trim()
                }
            },
            chartArea: {
                width: layout === 'vertical' ? '70%' : '85%',
                height: '70%'
            },
            tooltip: {
                textStyle: {
                    fontSize: 14
                }
            },
            bar: { groupWidth: '75%' }
        };

        // Use BarChart for vertical layout, ColumnChart for horizontal
        const ChartType = layout === 'vertical'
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
