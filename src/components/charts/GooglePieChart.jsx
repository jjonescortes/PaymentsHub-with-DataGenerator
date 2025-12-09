import React, { useEffect, useRef, useState } from 'react';
import { CHART_COLORS } from '../../data/constants';
import './Charts.css';

export default function GooglePieChart({
    data,
    dataKey = 'value',
    nameKey = 'name',
    colors = CHART_COLORS,
    height = 300,
    innerRadius = 0,
    showLegend = true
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
    }, [isLoaded, data, dataKey, nameKey, colors, innerRadius]);

    const drawChart = () => {
        // Prepare data for Google Charts
        const rows = data.map(row => [row[nameKey], row[dataKey] || 0]);
        const dataTable = window.google.visualization.arrayToDataTable([
            ['Category', 'Value'],
            ...rows
        ]);

        // Chart options
        const options = {
            height: height,
            backgroundColor: 'transparent',
            colors: colors,
            legend: {
                position: showLegend ? 'bottom' : 'none',
                textStyle: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-light').trim(),
                    fontSize: 14
                }
            },
            pieHole: innerRadius > 0 ? 0.4 : 0, // Donut chart if innerRadius is set
            chartArea: {
                width: '90%',
                height: showLegend ? '70%' : '85%'
            },
            tooltip: {
                textStyle: {
                    fontSize: 14
                },
                showColorCode: true
            },
            pieSliceText: 'percentage',
            pieSliceTextStyle: {
                color: '#ffffff',
                fontSize: 12
            }
        };

        const chart = new window.google.visualization.PieChart(chartRef.current);
        chart.draw(dataTable, options);
    };

    return (
        <div className="chart-container" style={{ flex: 1, position: 'relative', width: '100%', minHeight: '300px' }}>
            <div ref={chartRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
        </div>
    );
}
