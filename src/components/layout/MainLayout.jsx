import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from './Navigation';
import './MainLayout.css';

export default function MainLayout({ children, filters, onFilterChange }) {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className="main-layout">
            <main className="main-content">
                <div className="main-container">
                    <Navigation filters={filters} onFilterChange={onFilterChange} />
                    {children}
                </div>
            </main>
        </div>
    );
}
