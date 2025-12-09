import React, { useEffect, useRef, useState } from 'react';
import './Charts.css';

export default function GoogleAreaChart({
    data,
    dataKey = 'value',
    xKey = 'date',
    color = '#6C43E0',
    height = 300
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
    }, [isLoaded, data, dataKey, xKey, color]);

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
                },
                // Intelligent tick calculation for readability - show max 8 ticks
                maxTextLines: 1,
                slantedText: false,
                ...(data.length > 8 && {
                    showTextEvery: Math.ceil(data.length / 8)
                })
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
                width: '85%',
                height: '70%'
            },
            areaOpacity: 0.3,
            lineWidth: 2,
            pointSize: 4,
            tooltip: {
                textStyle: {
                    fontSize: 14
                }
            }
        };

        const chart = new window.google.visualization.AreaChart(chartRef.current);
        chart.draw(dataTable, options);
    };

    return (
        <div className="chart-container">
            <div ref={chartRef} style={{ width: '100%', height: `${height}px` }} />
        </div>
    );
}
