import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './SidebarNav.css';
import RecurlyLogo from '../../assets/recurly_logo.png';

// --- Icons ---
// Re-implementing the SVGs from the provided file as components

const Icons = {
    Admin: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <path d="M9 2L10 6L14 7L10 8L9 12L8 8L4 7L8 6L9 2Z" fill="currentColor" />
            <circle cx="5" cy="5" r="1" fill="currentColor" />
            <circle cx="13" cy="5" r="1" fill="currentColor" />
        </svg>
    ),
    Analytics: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <path d="M3 14V10M9 14V4M15 14V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    ),
    Customers: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 15C3 12.2386 5.68629 10 9 10C12.3137 10 15 12.2386 15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    ),
    Configuration: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <path d="M9 11.5C10.3807 11.5 11.5 10.3807 11.5 9C11.5 7.61929 10.3807 6.5 9 6.5C7.61929 6.5 6.5 7.61929 6.5 9C6.5 10.3807 7.61929 11.5 9 11.5Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M14.5 9C14.5 9.55 14.45 10.05 14.35 10.55L16.2 12.05L14.7 14.55L12.5 13.65C11.85 14.25 11.1 14.7 10.25 14.95L9.75 17.25H6.75L6.25 14.95C5.4 14.7 4.65 14.25 4 13.65L1.8 14.55L0.3 12.05L2.15 10.55C2.05 10.05 2 9.55 2 9C2 8.45 2.05 7.95 2.15 7.45L0.3 5.95L1.8 3.45L4 4.35C4.65 3.75 5.4 3.3 6.25 3.05L6.75 0.75H9.75L10.25 3.05C11.1 3.3 11.85 3.75 12.5 4.35L14.7 3.45L16.2 5.95L14.35 7.45C14.45 7.95 14.5 8.45 14.5 9Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    ),
    AppManagement: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <rect x="3" y="3" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="10" y="3" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="3" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="10" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    ),
    Integrations: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <path d="M4 9H14M9 4V14M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    ),
    RevRec: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <path d="M3 9H15M8 3L3 9L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    Environment: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 9H15M9 3C10.6569 4.65685 11.5 6.82843 11.5 9C11.5 11.1716 10.6569 13.3431 9 15C7.34315 13.3431 6.5 11.1716 6.5 9C6.5 6.82843 7.34315 4.65685 9 3Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    ),
    Compass: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 7L7 11L7 7L11 7Z" fill="currentColor" />
        </svg>
    ),
    Payments: () => (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="nav-icon">
            <rect x="2" y="5" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M2 8H16" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="5" cy="11" r="0.75" fill="currentColor" />
        </svg>
    ),
    AIAnswers: () => (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="nav-icon">
            <path d="M8 1.5L9.5 5.5L13.5 7L9.5 8.5L8 12.5L6.5 8.5L2.5 7L6.5 5.5L8 1.5Z" fill="currentColor" />
            <circle cx="3" cy="4" r="1" fill="currentColor" />
            <circle cx="13" cy="4" r="1" fill="currentColor" />
        </svg>
    )
};

const TriangleIcon = ({ expanded }) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
        style={{ transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s', width: 16, height: 16 }}>
        <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function SidebarNav({ isOpen, onClose }) {
    const navigate = useNavigate();
    const location = useLocation();

    // State management
    const [expandedItems, setExpandedItems] = useState({ payments: true }); // Default expanded for demo
    const [hoveredNav, setHoveredNav] = useState(null);

    // Determine active item from location (simple logic)
    const getActiveItem = () => {
        const path = location.pathname;
        if (path === '/') return 'payments-hub';
        if (path.includes('analytics')) return 'payments-analytics';
        // ... (rest same)
        return null;
    };

    const activeNav = getActiveItem();

    const toggleExpanded = (key) => {
        setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleNavClick = (path, id) => {
        if (path) navigate(path);
        if (window.innerWidth <= 1024 && onClose) onClose(); // Close on click on mobile
    };

    return (
        <div className={`sidebar-nav ${isOpen ? 'open' : ''}`}>
            {/* Logo/Brand placeholder could go here if moving branding to sidebar */}
            <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #333', padding: '0 20px' }}>
                <img src={RecurlyLogo} alt="Recurly" style={{ maxWidth: '100%', maxHeight: '40px' }} />
            </div>

            <div className="sidebar-content">
                {/* Site Selector */}
                <div className="site-selector-container">
                    <button className="site-selector-button">
                        <div className="site-selector-text-container">
                            <span className="site-selector-text">Main Business Site</span>
                        </div>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="site-selector-icon">
                            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                <div className="nav-sections">
                    {/* AI Answers */}
                    <div className="nav-section">
                        <button
                            className={`nav-item-button ${activeNav === 'ai-answers' ? 'active' : ''}`}
                            onMouseEnter={() => setHoveredNav('ai-answers')}
                            onMouseLeave={() => setHoveredNav(null)}
                        >
                            <Icons.AIAnswers />
                            <span className="nav-label">AI Answers</span>
                        </button>
                    </div>

                    {/* Customers */}
                    <div className="nav-section">
                        <button
                            className={`nav-item-button ${activeNav === 'customers' ? 'active' : ''}`}
                            onClick={() => handleNavClick('/customers', 'customers')}
                        >
                            <Icons.Customers />
                            <span className="nav-label">Customers</span>
                        </button>
                    </div>

                    {/* Compass */}
                    <div className="nav-section">
                        <button
                            className={`nav-item-button ${activeNav === 'compass' ? 'active' : ''}`}
                        >
                            <Icons.Compass />
                            <span className="nav-label">Compass</span>
                        </button>
                    </div>

                    {/* Analytics */}
                    <div className="nav-section">
                        <button className="nav-item-button">
                            <Icons.Analytics />
                            <span className="nav-label">Analytics</span>
                        </button>
                    </div>

                    {/* Payments (Expandable) */}
                    <div className="nav-section">
                        <button
                            className={`nav-item-button ${activeNav === 'payments' ? 'active' : ''}`}
                            onClick={() => toggleExpanded('payments')}
                        >
                            <Icons.Payments />
                            <span className="nav-label">Payments</span>
                        </button>

                        {expandedItems.payments && (
                            <div className="submenu-container">
                                <button
                                    className={`submenu-item ${activeNav === 'payments-hub' ? 'active' : ''}`}
                                    onClick={() => handleNavClick('/', 'payments-hub')}
                                >
                                    <span className="submenu-label">Payments Hub</span>
                                </button>

                                {/* Nested Payments Analytics */}
                                <div style={{ paddingLeft: 8 }}>
                                    <button
                                        className="submenu-item"
                                        style={{ display: 'flex', alignItems: 'center' }}
                                        onClick={(e) => { e.stopPropagation(); toggleExpanded('payments-analytics'); }}
                                    >
                                        <TriangleIcon expanded={expandedItems['payments-analytics']} />
                                        <span className="submenu-label">Payments Analytics</span>
                                    </button>

                                    {expandedItems['payments-analytics'] && (
                                        <button className="submenu-item" style={{ paddingLeft: 32 }}>
                                            <span className="submenu-label">View Reports</span>
                                        </button>
                                    )}
                                </div>

                                <button className="submenu-item">
                                    <span className="submenu-label">Payment Gateways</span>
                                </button>
                                <button className="submenu-item">
                                    <span className="submenu-label">Apple Pay</span>
                                </button>
                                <button className="submenu-item">
                                    <span className="submenu-label">Settings</span>
                                </button>
                            </div>
                        )}
                    </div>

                    {/* App Management */}
                    <div className="nav-section">
                        <button className="nav-item-button">
                            <Icons.AppManagement />
                            <span className="nav-label">App Management</span>
                        </button>
                    </div>

                    {/* Configuration, Integrations, etc. skipped for brevity to match main look */}
                    <div className="nav-section">
                        <button className="nav-item-button">
                            <Icons.Configuration />
                            <span className="nav-label">Configuration</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
