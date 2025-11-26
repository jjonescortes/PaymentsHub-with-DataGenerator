import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Globe from 'react-globe.gl';
import { formatCurrency, formatNumber } from '../utils/formatters';
import './Globe3D.css';

export default function Globe3D({ countriesData }) {
    const navigate = useNavigate();
    const globeEl = useRef();
    const [autoRotate, setAutoRotate] = useState(true);
    const [globeReady, setGlobeReady] = useState(false);

    // Transform countries data for globe visualization
    const pointsData = countriesData.map(country => ({
        lat: country.lat,
        lng: country.lng,
        size: Math.log(country.volume) / 3, // Logarithmic scale for better visualization
        color: getColorByAuthRate(country.authRate),
        country: country.name,
        code: country.code,
        volume: country.volume,
        transactions: country.transactions,
        authRate: country.authRate,
        status: country.status,
    }));

    // Color based on auth rate
    function getColorByAuthRate(authRate) {
        if (authRate >= 90) return '#10b981'; // Green
        if (authRate >= 80) return '#f59e0b'; // Yellow/Amber
        return '#ef4444'; // Red
    }

    // Auto-rotate effect
    useEffect(() => {
        if (globeEl.current && autoRotate) {
            globeEl.current.controls().autoRotate = true;
            globeEl.current.controls().autoRotateSpeed = 0.5;
        } else if (globeEl.current) {
            globeEl.current.controls().autoRotate = false;
        }
    }, [autoRotate]);

    // Set initial view
    useEffect(() => {
        if (globeEl.current) {
            globeEl.current.pointOfView({ lat: 20, lng: 0, altitude: 2.5 }, 1000);
            setGlobeReady(true);
        }
    }, []);

    // Handle point click
    const handlePointClick = (point) => {
        if (point && point.code) {
            navigate(`/metrics/billing-countries?country=${point.code}`);
        }
    };

    // Custom label for tooltip
    const pointLabel = (point) => `
    <div class="globe-tooltip">
      <div class="globe-tooltip-header">${point.country}</div>
      <div class="globe-tooltip-row">
        <span class="globe-tooltip-label">Volume:</span>
        <span class="globe-tooltip-value">${formatCurrency(point.volume, true)}</span>
      </div>
      <div class="globe-tooltip-row">
        <span class="globe-tooltip-label">Transactions:</span>
        <span class="globe-tooltip-value">${formatNumber(point.transactions)}</span>
      </div>
      <div class="globe-tooltip-row">
        <span class="globe-tooltip-label">Auth Rate:</span>
        <span class="globe-tooltip-value">${point.authRate.toFixed(1)}%</span>
      </div>
      <div class="globe-tooltip-footer">Click to view details</div>
    </div>
  `;

    return (
        <div className="globe-container">
            <div className="globe-header">
                <h2 className="globe-title">Where Payments Are Coming From</h2>
                <button
                    className="globe-rotate-toggle"
                    onClick={() => setAutoRotate(!autoRotate)}
                >
                    {autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
                </button>
            </div>

            <div className="globe-wrapper">
                <Globe
                    ref={globeEl}
                    globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
                    bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                    backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"

                    pointsData={pointsData}
                    pointAltitude={0.01}
                    pointRadius={d => d.size}
                    pointColor={d => d.color}
                    pointLabel={pointLabel}
                    onPointClick={handlePointClick}
                    pointsMerge={false}

                    atmosphereColor="#6C43E0"
                    atmosphereAltitude={0.15}

                    width={window.innerWidth > 1440 ? 1400 : window.innerWidth - 100}
                    height={600}
                />

                {!globeReady && (
                    <div className="globe-loading">
                        <div className="globe-loading-spinner"></div>
                        <p>Loading globe...</p>
                    </div>
                )}
            </div>

            <div className="globe-legend">
                <div className="globe-legend-item">
                    <div className="globe-legend-color" style={{ backgroundColor: '#10b981' }}></div>
                    <span>Auth Rate ≥ 90%</span>
                </div>
                <div className="globe-legend-item">
                    <div className="globe-legend-color" style={{ backgroundColor: '#f59e0b' }}></div>
                    <span>Auth Rate 80-90%</span>
                </div>
                <div className="globe-legend-item">
                    <div className="globe-legend-color" style={{ backgroundColor: '#ef4444' }}></div>
                    <span>Auth Rate &lt; 80%</span>
                </div>
                <div className="globe-legend-item">
                    <div className="globe-legend-size-indicator"></div>
                    <span>Point size = Transaction volume</span>
                </div>
            </div>
        </div>
    );
}
