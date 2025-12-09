import React, { useState } from 'react';
import { Activity, Moon, Sun } from 'lucide-react';
import FilterPill from '../ui/FilterPill';
import { formatDate } from '../../utils/formatters';
import './Navigation.css';
import { useLayoutContext } from '../../context/LayoutContext';

export default function Navigation({ filters, onFilterChange }) {
    const { topBarContent } = useLayoutContext();
    const [darkMode, setDarkMode] = useState(false);
    const lastUpdated = new Date();

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.setAttribute('data-theme', !darkMode ? 'dark' : 'light');
    };

    return (
        <nav className="navigation">
            <div className="navigation-container">
                <div className="navigation-top">
                    <div className="navigation-brand">
                        <Activity className="navigation-logo" size={28} />
                        <span className="navigation-title">Payments Hub</span>
                    </div>

                    <div className="navigation-meta">
                        <span className="navigation-updated">
                            Last updated: {formatDate(lastUpdated, 'datetime')}
                        </span>
                    </div>
                </div>

                <div className="navigation-filters">
                    <div className="navigation-filters-group">
                        {topBarContent ? (
                            topBarContent
                        ) : (
                            <>
                                <FilterPill
                                    label="Time Range"
                                    options={['7 days', '30 days', '90 days', '1 year']}
                                    value={filters.timeRange}
                                    onChange={(value) => onFilterChange('timeRange', value)}
                                />

                                <FilterPill
                                    label="Country"
                                    options={['All Countries', 'United States', 'United Kingdom', 'Germany', 'France', 'Canada']}
                                    value={filters.country}
                                    onChange={(value) => onFilterChange('country', value)}
                                />

                                <FilterPill
                                    label="Gateway"
                                    options={['Any', 'Stripe', 'Adyen', 'Braintree', 'PayPal', 'Square', 'Checkout.com']}
                                    value={filters.gateway}
                                    onChange={(value) => onFilterChange('gateway', value)}
                                />

                                <FilterPill
                                    label="Payment Type"
                                    options={['All Types', 'Credit Card', 'Debit Card', 'PayPal', 'Apple Pay', 'Google Pay', 'Bank Transfer', 'Venmo', 'Amazon Pay']}
                                    value={filters.paymentType}
                                    onChange={(value) => onFilterChange('paymentType', value)}
                                />
                            </>
                        )}
                    </div>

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
