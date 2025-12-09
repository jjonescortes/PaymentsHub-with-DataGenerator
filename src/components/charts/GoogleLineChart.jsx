import React, { useEffect, useRef, useState } from 'react';
import { CHART_COLORS } from '../../data/constants';
import './Charts.css';

export default function GoogleLineChart({
    data,
    lines = [], // Array of { dataKey, color, name }
    xKey = 'date',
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
    }, [isLoaded, data, lines, xKey]);

    const drawChart = () => {
        // Prepare data for Google Charts
        const headers = [xKey, ...lines.map(line => line.name || line.dataKey)];
        const rows = data.map(row => {
            return [
                row[xKey],
                ...lines.map(line => row[line.dataKey] || 0)
            ];
        });

        const dataTable = window.google.visualization.arrayToDataTable([headers, ...rows]);

        // Chart options
        const options = {
            height: height,
            backgroundColor: 'transparent',
            colors: lines.map((line, index) => line.color || CHART_COLORS[index]),
            legend: {
                position: lines.length > 1 ? 'bottom' : 'none',
                textStyle: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-light').trim(),
                    fontSize: 14
                }
            },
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
            lineWidth: 2,
            pointSize: 4,
            tooltip: {
                textStyle: {
                    fontSize: 14
                }
            }
        };

        const chart = new window.google.visualization.LineChart(chartRef.current);
        chart.draw(dataTable, options);
    };

    return (
        <div className="chart-container">
            <div ref={chartRef} style={{ width: '100%', height: `${height}px` }} />
        </div>
    );
}
