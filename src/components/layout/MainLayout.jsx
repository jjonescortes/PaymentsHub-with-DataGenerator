import React from 'react';
import Navigation from './Navigation';
import './MainLayout.css';

export default function MainLayout({ children }) {
    return (
        <div className="main-layout">
            <Navigation />
            <main className="main-content">
                <div className="main-container">
                    {children}
                </div>
            </main>
        </div>
    );
}
