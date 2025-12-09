import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Navigation from './Navigation';
import SidebarNav from '../SidebarNav/SidebarNav';
import './MainLayout.css';

export default function MainLayout({ children, filters, onFilterChange }) {
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
        // Close sidebar on route change on mobile
        setSidebarOpen(false);
    }, [location.pathname]);

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    return (
        <div className="main-layout" style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            <div className={`sidebar-wrapper ${sidebarOpen ? 'open' : ''}`}>
                <SidebarNav isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            </div>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                    style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 40, display: 'none' }}
                />
            )}

            <div className="content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                {/* Top Header with Mobile Menu Button */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>

                    {/* Mobile Header Bar (visible only on small screens) */}
                    <div className="mobile-header" style={{ display: 'none', padding: '12px 16px', background: '#fff', borderBottom: '1px solid #e1e1e1', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <button onClick={toggleSidebar} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                                <Menu size={24} color="#333" />
                            </button>
                            <span style={{ fontWeight: 600, fontSize: '.9rem' }}>Payments Hub</span>
                        </div>
                    </div>

                    <Navigation filters={filters} onFilterChange={onFilterChange} mobileMenuAction={toggleSidebar} />
                </div>

                <main className="main-content" style={{ padding: '0 24px 24px 24px', flex: 1 }}>
                    <div className="main-container" style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
