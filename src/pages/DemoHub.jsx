import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe, Activity, CreditCard, Shield } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import BillingCountries from './BillingCountries';
import GatewayFailover from './GatewayFailover';
import { AccountUpdater } from './AdditionalPages';
import { demoCountriesData, demoGatewayData, demoAccountUpdaterMetrics } from '../data/demoData';

export default function DemoHub() {
    const navigate = useNavigate();

    const useCases = [
        {
            id: 'use-case-1',
            title: 'Use Case 1: Reducing Involuntary Churn',
            description: 'Identify expired cards as the main churn driver and enable Account Updater to recover revenue.',
            icon: CreditCard,
            path: '/demo/account-updater',
            metrics: ['Renewal Auth Rate', 'Card Updates', 'Recovered Revenue']
        },
        {
            id: 'use-case-2',
            title: 'Use Case 2: Proactive Ops Detection',
            description: 'Detect a high-latency anomaly with Braintree in the UK before it escalates to customer complaints.',
            icon: Activity,
            path: '/demo/gateway-failover',
            metrics: ['Gateway Health', 'Latency Spike', 'Error Rates']
        },
        {
            id: 'use-case-3',
            title: 'Use Case 3: Signup Optimization',
            description: 'Analyze low authorization rates in Germany to justify enabling local payment methods.',
            icon: Globe,
            path: '/demo/billing-countries',
            metrics: ['Geo Auth Rates', 'Payment Mix', 'Signup Friction']
        }
    ];

    return (
        <div className="detail-page">
            <PageHeader
                title="Payments Hub Demo Scenarios"
                description="Select a use case to launch the interactive demo with pre-configured data scenarios."
            />

            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
                {useCases.map((useCase) => (
                    <Card
                        key={useCase.id}
                        className="stat-card stat-card-clickable"
                        onClick={() => navigate(useCase.path)}
                    >
                        <div className="stat-card-header" style={{ marginBottom: '1rem' }}>
                            <useCase.icon className="stat-card-icon" size={24} />
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>{useCase.title}</h3>
                        </div>

                        <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                            {useCase.description}
                        </p>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                            {useCase.metrics.map(metric => (
                                <span key={metric} style={{
                                    fontSize: '0.75rem',
                                    padding: '0.25rem 0.5rem',
                                    background: 'var(--color-background)',
                                    borderRadius: '4px',
                                    color: 'var(--color-text-light)'
                                }}>
                                    {metric}
                                </span>
                            ))}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', color: 'var(--color-primary)', fontWeight: 500, marginTop: 'auto' }}>
                            <span>Launch Demo</span>
                            <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}

// Wrapper Components with Demo Data Injection

export function DemoBillingCountries() {
    return (
        <BillingCountries
            customData={{ countriesData: demoCountriesData }}
        />
    );
}

export function DemoGatewayFailover() {
    return (
        <GatewayFailover
            customData={{ gatewayData: demoGatewayData }}
        />
    );
}

export function DemoAccountUpdater() {
    return (
        <AccountUpdater
            customData={{ accountUpdaterMetrics: demoAccountUpdaterMetrics }}
        />
    );
}
