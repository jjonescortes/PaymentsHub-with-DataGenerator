import { countriesData, gatewayData, accountUpdaterMetrics } from './mockData';

// Use Case 3: Signup Optimization - Germany Low Auth Rate
export const demoCountriesData = countriesData.map(country => {
    if (country.code === 'DE') {
        return { ...country, authRate: 85.2 };
    }
    return country;
});

// Use Case 2: Ops Alert - Braintree High Latency
export const demoGatewayData = gatewayData.map(gateway => {
    if (gateway.name === 'Braintree') {
        return {
            ...gateway,
            responseTime: 412,
            p95Latency: 892,
            successRate: 93.2,
            status: 'Warning'
        };
    }
    return gateway;
});

// Use Case 1: Account Updater (already matches production, but keeping for completeness if we want to tweak)
export const demoAccountUpdaterMetrics = {
    ...accountUpdaterMetrics
};

export default {
    demoCountriesData,
    demoGatewayData,
    demoAccountUpdaterMetrics
};
