import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatNumber } from '../utils/formatters';
import './WorldMap.css';

export default function WorldMap({ countriesData }) {
    const navigate = useNavigate();
    const [hoveredCountry, setHoveredCountry] = useState(null);
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

    // Get top 30 countries for better visualization
    const topCountries = [...countriesData]
        .sort((a, b) => b.volume - a.volume)
        .slice(0, 30);

    // Color based on auth rate
    const getColor = (authRate) => {
        if (authRate >= 93) return '#10b981'; // Green
        if (authRate >= 90) return '#3b82f6'; // Blue
        if (authRate >= 85) return '#f59e0b'; // Yellow/Amber
        return '#ef4444'; // Red
    };

    // Size based on volume (for circles)
    const getSize = (volume, index) => {
        if (index < 5) return 28; // Top 5
        if (index < 10) return 22; // Top 10
        if (index < 20) return 16; // Top 20
        return 12; // Rest
    };

    const handleCountryClick = (country) => {
        navigate(`/metrics/billing-countries?country=${country.code}`);
    };

    const handleMouseMove = (e, country) => {
        setHoveredCountry(country);
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltipPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
    };

    const handleMouseLeave = () => {
        setHoveredCountry(null);
    };

    // Convert lat/lng to SVG coordinates (Mercator-like projection)
    const projectToSVG = (lat, lng) => {
        // Simple equirectangular projection
        const x = ((lng + 180) / 360) * 1400 + 50;
        const y = ((90 - lat) / 180) * 650 + 50;
        return { x, y };
    };

    return (
        <div className="world-map-container">
            <div className="world-map-header">
                <h2 className="world-map-title">Global Payment Distribution</h2>
                <p className="world-map-subtitle">
                    Top {topCountries.length} markets by transaction volume • Click any country to view details
                </p>
            </div>

            <div className="world-map-wrapper">
                <svg
                    viewBox="0 0 1500 750"
                    className="world-map-svg"
                    onMouseLeave={handleMouseLeave}
                >
                    {/* Background */}
                    <rect width="1500" height="750" fill="#f8fafc" rx="12" />

                    {/* Grid lines for reference */}
                    <g className="grid-lines" opacity="0.3">
                        {/* Vertical lines (longitude) */}
                        {Array.from({ length: 13 }, (_, i) => (
                            <line
                                key={`v-${i}`}
                                x1={50 + i * 116.67}
                                y1="50"
                                x2={50 + i * 116.67}
                                y2="700"
                                stroke="#cbd5e1"
                                strokeWidth="1"
                                strokeDasharray="4 4"
                            />
                        ))}
                        {/* Horizontal lines (latitude) */}
                        {Array.from({ length: 7 }, (_, i) => (
                            <line
                                key={`h-${i}`}
                                x1="50"
                                y1={50 + i * 108.33}
                                x2="1450"
                                y2={50 + i * 108.33}
                                stroke="#cbd5e1"
                                strokeWidth="1"
                                strokeDasharray="4 4"
                            />
                        ))}
                    </g>

                    {/* Equator line */}
                    <line
                        x1="50"
                        y1="375"
                        x2="1450"
                        y2="375"
                        stroke="#94a3b8"
                        strokeWidth="2"
                        strokeDasharray="8 4"
                        opacity="0.5"
                    />

                    {/* Prime Meridian */}
                    <line
                        x1="750"
                        y1="50"
                        x2="750"
                        y2="700"
                        stroke="#94a3b8"
                        strokeWidth="2"
                        strokeDasharray="8 4"
                        opacity="0.5"
                    />

                    {/* Country points */}
                    {topCountries.map((country, index) => {
                        const { x, y } = projectToSVG(country.lat, country.lng);
                        const size = getSize(country.volume, index);
                        const color = getColor(country.authRate);

                        return (
                            <g key={country.code}>
                                {/* Outer glow */}
                                <circle
                                    cx={x}
                                    cy={y}
                                    r={size + 4}
                                    fill={color}
                                    opacity="0.15"
                                    className="country-glow"
                                />
                                {/* Main point */}
                                <circle
                                    cx={x}
                                    cy={y}
                                    r={size}
                                    fill={color}
                                    opacity="0.9"
                                    stroke="white"
                                    strokeWidth="3"
                                    className="country-point"
                                    onMouseMove={(e) => handleMouseMove(e, country)}
                                    onClick={() => handleCountryClick(country)}
                                    style={{ cursor: 'pointer' }}
                                />
                                {/* Country code label for top 10 */}
                                {index < 10 && (
                                    <text
                                        x={x}
                                        y={y - size - 10}
                                        textAnchor="middle"
                                        fontSize="12"
                                        fontWeight="700"
                                        fill="#1e293b"
                                        style={{ pointerEvents: 'none', userSelect: 'none' }}
                                    >
                                        {country.code}
                                    </text>
                                )}
                            </g>
                        );
                    })}
                </svg>

                {/* Tooltip */}
                {hoveredCountry && (
                    <div
                        className="world-map-tooltip"
                        style={{
                            left: tooltipPos.x + 20,
                            top: tooltipPos.y - 80,
                        }}
                    >
                        <div className="tooltip-header">{hoveredCountry.name}</div>
                        <div className="tooltip-row">
                            <span className="tooltip-label">Volume:</span>
                            <span className="tooltip-value">{formatCurrency(hoveredCountry.volume, true)}</span>
                        </div>
                        <div className="tooltip-row">
                            <span className="tooltip-label">Transactions:</span>
                            <span className="tooltip-value">{formatNumber(hoveredCountry.transactions)}</span>
                        </div>
                        <div className="tooltip-row">
                            <span className="tooltip-label">Auth Rate:</span>
                            <span className="tooltip-value">{hoveredCountry.authRate.toFixed(1)}%</span>
                        </div>
                        <div className="tooltip-footer">Click to view details →</div>
                    </div>
                )}
            </div>

            <div className="world-map-legend">
                <div className="legend-section">
                    <span className="legend-title">Auth Rate:</span>
                    <div className="legend-item">
                        <div className="legend-color" style={{ backgroundColor: '#10b981' }}></div>
                        <span>≥ 93%</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color" style={{ backgroundColor: '#3b82f6' }}></div>
                        <span>90-93%</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color" style={{ backgroundColor: '#f59e0b' }}></div>
                        <span>85-90%</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-color" style={{ backgroundColor: '#ef4444' }}></div>
                        <span>&lt; 85%</span>
                    </div>
                </div>
                <div className="legend-section">
                    <span className="legend-title">Point Size:</span>
                    <div className="legend-item">
                        <div className="legend-size legend-size-large"></div>
                        <span>Top 5 markets</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-size legend-size-medium"></div>
                        <span>Top 10 markets</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-size legend-size-small"></div>
                        <span>Other markets</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
