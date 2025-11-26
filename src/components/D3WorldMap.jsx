import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatNumber } from '../utils/formatters';
import './D3WorldMap.css';

export default function D3WorldMap({ countriesData }) {
    const svgRef = useRef();
    const containerRef = useRef();
    const navigate = useNavigate();
    const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, content: null });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch world topology
        d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
            .then(world => {
                setLoading(false);
                renderMap(world);
            })
            .catch(err => {
                console.error("Error loading map data:", err);
                setLoading(false);
            });
    }, [countriesData]);

    const renderMap = (world) => {
        if (!svgRef.current) return;

        const width = 960;
        const height = 500;
        const countries = topojson.feature(world, world.objects.countries).features;
        const borders = topojson.mesh(world, world.objects.countries, (a, b) => a !== b);

        // Clear previous render
        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();

        // Map data to countries
        const countryMap = new Map(countriesData.map(d => [d.code, d]));

        // Color scale for auth rate
        const colorScale = d3.scaleThreshold()
            .domain([80, 85, 90, 93])
            .range(['#ef4444', '#f97316', '#f59e0b', '#3b82f6', '#10b981']);

        // Radius scale for volume
        const radiusScale = d3.scaleSqrt()
            .domain([0, d3.max(countriesData, d => d.volume)])
            .range([2, 20]);

        // Projection
        const projection = d3.geoEqualEarth()
            .scale(160)
            .translate([width / 2, height / 2]);

        const path = d3.geoPath(projection);

        // Zoom behavior
        const zoom = d3.zoom()
            .scaleExtent([1, 8])
            .on('zoom', (event) => {
                g.attr('transform', event.transform);
            });

        svg.call(zoom);

        const g = svg.append('g');

        // Draw countries
        g.selectAll('path')
            .data(countries)
            .enter().append('path')
            .attr('d', path)
            .attr('fill', '#f1f5f9')
            .attr('stroke', '#cbd5e1')
            .attr('stroke-width', 0.5)
            .attr('class', 'country')
            .on('click', (event, d) => {
                // Try to find country code from ID (ISO 3166-1 numeric to alpha-2 is hard without a map)
                // For now, we rely on the data matching logic if possible, or just skip click if no data
                // Actually, world-atlas uses numeric IDs. We need a mapping or just rely on name matching if possible.
                // Let's try to match by name if available in properties, or just ignore for now and rely on bubbles.
            });

        // Draw bubbles for countries with data
        // We need lat/lng. countriesData has lat/lng.
        g.selectAll('circle')
            .data(countriesData)
            .enter().append('circle')
            .attr('cx', d => projection([d.lng, d.lat])[0])
            .attr('cy', d => projection([d.lng, d.lat])[1])
            .attr('r', d => radiusScale(d.volume))
            .attr('fill', d => colorScale(d.authRate))
            .attr('stroke', '#fff')
            .attr('stroke-width', 1)
            .attr('fill-opacity', 0.8)
            .attr('class', 'country-bubble')
            .style('cursor', 'pointer')
            .on('mouseover', (event, d) => {
                setTooltip({
                    visible: true,
                    x: event.pageX,
                    y: event.pageY,
                    content: d
                });
                d3.select(event.currentTarget)
                    .attr('stroke', '#000')
                    .attr('stroke-width', 2);
            })
            .on('mouseout', (event) => {
                setTooltip(prev => ({ ...prev, visible: false }));
                d3.select(event.currentTarget)
                    .attr('stroke', '#fff')
                    .attr('stroke-width', 1);
            })
            .on('click', (event, d) => {
                navigate(`/metrics/billing-countries?country=${d.code}`);
            });

    };

    return (
        <div className="d3-map-container" ref={containerRef}>
            {loading && <div className="map-loading">Loading Map...</div>}
            <svg ref={svgRef} viewBox="0 0 960 500" className="d3-map-svg"></svg>

            {tooltip.visible && tooltip.content && (
                <div
                    className="d3-tooltip"
                    style={{ left: tooltip.x + 10, top: tooltip.y - 10 }}
                >
                    <div className="tooltip-header">{tooltip.content.name}</div>
                    <div className="tooltip-row">
                        <span>Auth Rate:</span>
                        <span className="font-bold">{tooltip.content.authRate.toFixed(1)}%</span>
                    </div>
                    <div className="tooltip-row">
                        <span>Volume:</span>
                        <span className="font-bold">{formatCurrency(tooltip.content.volume, true)}</span>
                    </div>
                    <div className="tooltip-row">
                        <span>Txns:</span>
                        <span className="font-bold">{formatNumber(tooltip.content.transactions)}</span>
                    </div>
                </div>
            )}

            <div className="map-legend">
                <div className="legend-title">Auth Rate</div>
                <div className="legend-scale">
                    <div className="legend-item"><span className="dot" style={{ background: '#10b981' }}></span> ≥ 93%</div>
                    <div className="legend-item"><span className="dot" style={{ background: '#3b82f6' }}></span> 90-93%</div>
                    <div className="legend-item"><span className="dot" style={{ background: '#f59e0b' }}></span> 85-90%</div>
                    <div className="legend-item"><span className="dot" style={{ background: '#f97316' }}></span> 80-85%</div>
                    <div className="legend-item"><span className="dot" style={{ background: '#ef4444' }}></span> &lt; 80%</div>
                </div>
            </div>
        </div>
    );
}
