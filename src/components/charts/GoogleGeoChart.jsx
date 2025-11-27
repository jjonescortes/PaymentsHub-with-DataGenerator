import React, { useEffect, useRef, useState } from 'react';
import './Charts.css';

export default function GoogleGeoChart({
    countriesData,
    height = 500
}) {
    const chartRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Load Google Charts with geochart package
        if (window.google && window.google.charts) {
            window.google.charts.load('current', {
                packages: ['geochart'],
                mapsApiKey: 'AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY' // Optional: add your own key
            });
            window.google.charts.setOnLoadCallback(() => setIsLoaded(true));
        }
    }, []);

    useEffect(() => {
        if (!isLoaded || !countriesData || countriesData.length === 0 || !chartRef.current) return;

        drawChart();
    }, [isLoaded, countriesData]);

    const drawChart = () => {
        // Prepare data for Google GeoChart
        // Format: [['Country', 'Volume', 'Transactions']]
        const rows = countriesData.map(country => [
            country.name,
            country.volume || 0,
            country.transactions || 0
        ]);

        const dataTable = window.google.visualization.arrayToDataTable([
            ['Country', 'Volume', 'Transactions'],
            ...rows
        ]);

        // Chart options
        const options = {
            height: typeof height === 'number' ? height : '100%',
            width: '100%',
            backgroundColor: 'transparent',
            colorAxis: {
                colors: ['#e3f2fd', '#2196f3', '#1565c0']
            },
            legend: {
                textStyle: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-light').trim(),
                    fontSize: 14
                }
            },
            tooltip: {
                textStyle: {
                    fontSize: 14
                },
                trigger: 'focus'
            },
            datalessRegionColor: getComputedStyle(document.documentElement).getPropertyValue('--color-grid').trim(),
            defaultColor: '#f5f5f5',
            keepAspectRatio: true
        };

        const chart = new window.google.visualization.GeoChart(chartRef.current);

        // Add click event listener for country selection
        window.google.visualization.events.addListener(chart, 'select', () => {
            const selection = chart.getSelection();
            if (selection.length > 0) {
                const row = selection[0].row;
                const countryName = dataTable.getValue(row, 0);

                // Navigate to billing countries page with country filter
                const event = new CustomEvent('countrySelected', { detail: { country: countryName } });
                window.dispatchEvent(event);
            }
        });

        chart.draw(dataTable, options);
    };

    return (
        <div className="chart-container" style={{ height: typeof height === 'number' ? `${height}px` : height, flex: 1, minHeight: 0 }}>
            <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
        </div>
    );
}
