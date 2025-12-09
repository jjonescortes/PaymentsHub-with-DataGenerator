import React, { useEffect, useRef, useState } from 'react';
import './Charts.css';

export default function GoogleGeoChart({
    countriesData,
    height = 400
}) {
    const chartRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        console.log('GoogleGeoChart: Initializing Google Charts...');

        // Check if Google Charts is already loaded
        if (window.google && window.google.charts) {
            console.log('GoogleGeoChart: Google Charts found, loading geochart package...');

            // Load the geochart package
            window.google.charts.load('current', {
                packages: ['geochart'],
                mapsApiKey: 'AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY'
            });

            window.google.charts.setOnLoadCallback(() => {
                console.log('GoogleGeoChart: GeoChart package loaded successfully');
                setIsLoaded(true);
            });
        } else {
            console.error('GoogleGeoChart: Google Charts library not found!');
        }
    }, []);

    useEffect(() => {
        console.log('GoogleGeoChart: Render effect triggered', {
            isLoaded,
            hasData: countriesData && countriesData.length > 0,
            dataLength: countriesData?.length,
            hasRef: !!chartRef.current
        });

        if (!isLoaded) {
            console.log('GoogleGeoChart: Charts not loaded yet, skipping render');
            return;
        }

        if (!countriesData || countriesData.length === 0) {
            console.log('GoogleGeoChart: No data available');
            return;
        }

        if (!chartRef.current) {
            console.log('GoogleGeoChart: Chart ref not available');
            return;
        }

        const drawChart = () => {
            try {
                console.log('GoogleGeoChart: Starting to draw chart with', countriesData.length, 'countries');

                // Prepare data for Google GeoChart
                const rows = countriesData.map(country => [
                    country.name,
                    country.volume || 0,
                    country.transactions || 0
                ]);

                console.log('GoogleGeoChart: Sample data:', rows.slice(0, 3));

                const dataTable = window.google.visualization.arrayToDataTable([
                    ['Country', 'Volume', 'Transactions'],
                    ...rows
                ]);

                const chartHeight = typeof height === 'number' ? height : 400;
                console.log('GoogleGeoChart: Chart height:', chartHeight);

                const options = {
                    height: chartHeight,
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

                console.log('GoogleGeoChart: Creating GeoChart instance...');
                const chart = new window.google.visualization.GeoChart(chartRef.current);

                window.google.visualization.events.addListener(chart, 'select', () => {
                    const selection = chart.getSelection();
                    if (selection.length > 0) {
                        const row = selection[0].row;
                        const countryName = dataTable.getValue(row, 0);
                        console.log('GoogleGeoChart: Country selected:', countryName);
                        const event = new CustomEvent('countrySelected', { detail: { country: countryName } });
                        window.dispatchEvent(event);
                    }
                });

                console.log('GoogleGeoChart: Drawing chart...');
                chart.draw(dataTable, options);
                console.log('GoogleGeoChart: Chart drawn successfully!');
            } catch (error) {
                console.error('GoogleGeoChart: Error drawing chart:', error);
            }
        };

        // Small delay to ensure DOM is ready
        setTimeout(() => {
            drawChart();
        }, 100);

        const handleResize = () => {
            if (chartRef.current) {
                console.log('GoogleGeoChart: Window resized, redrawing...');
                drawChart();
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded, countriesData]);

    const chartHeight = typeof height === 'number' ? height : 400;

    return (
        <div className="chart-container" style={{ height: `${chartHeight}px`, width: '100%' }}>
            <div ref={chartRef} style={{ width: '100%', height: '100%' }} />
        </div>
    );
}
