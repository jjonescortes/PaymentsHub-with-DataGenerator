import React, { useState } from 'react';
import { Activity, Moon, Sun } from 'lucide-react';
import { formatDate } from '../../utils/formatters';
import './Navigation.css';

export default function Navigation() {
    const [darkMode, setDarkMode] = useState(false);
    const lastUpdated = new Date();

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.setAttribute('data-theme', !darkMode ? 'dark' : 'light');
    };

    return (
        <nav className="navigation">
            <div className="navigation-container">
                <div className="navigation-brand">
                    <Activity className="navigation-logo" size={28} />
                    <span className="navigation-title">Payments Hub</span>
                </div>

                <div className="navigation-meta">
                    <span className="navigation-updated">
                        Last updated: {formatDate(lastUpdated, 'datetime')}
                    </span>
                </div>

                <div className="navigation-actions">
                    <button
                        className="navigation-theme-toggle"
                        onClick={toggleDarkMode}
                        aria-label="Toggle dark mode"
                    >
                        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
            </div>
        </nav>
    );
}
