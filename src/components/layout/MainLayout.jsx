import React from 'react';
import Navigation from './Navigation';
import './MainLayout.css';

export default function MainLayout({ children, filters, onFilterChange }) {
    return (
        <div className="main-layout">
            <Navigation filters={filters} onFilterChange={onFilterChange} />
            <main className="main-content">
                <div className="main-container">
                    {children}
                </div>
            </main>
        </div>
    );
}
