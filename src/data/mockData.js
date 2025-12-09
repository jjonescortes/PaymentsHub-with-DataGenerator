// Mock data for Payments Hub Dashboard

// Generate time series data with trend and seasonality
function generateTimeSeries(days, baseValue, variance = 0.2) {
    const data = [];
    const now = new Date();

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);

        // Add some seasonality (weekly cycle)
        const dayOfWeek = date.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const seasonality = isWeekend ? 0.9 : 1.05;

        // Add some trend (slight growth over time)
        const trend = 1 + (days - i) / days * 0.1;

        const randomVariance = 1 + (Math.random() - 0.5) * variance;

        let value = baseValue * seasonality * trend * randomVariance;

        // Cap percentage values at 100
        if (baseValue <= 100 && value > 100) value = 99.9;

        data.push({
            date: date.toISOString().split('T')[0],
            value: value,
        });
    }

    return data;
}

// Countries data (156 countries) with geographic coordinates
export const countriesData = [
    { code: 'US', name: 'United States', volume: 4520000000, transactions: 89200000, authRate: 94.2, status: 'Healthy', lat: 37.0902, lng: -95.7129 },
    { code: 'GB', name: 'United Kingdom', volume: 2850000000, transactions: 64500000, authRate: 93.8, status: 'Healthy', lat: 55.3781, lng: -3.4360 },
    { code: 'DE', name: 'Germany', volume: 2210000000, transactions: 53400000, authRate: 92.5, status: 'Healthy', lat: 51.1657, lng: 10.4515 },
    { code: 'FR', name: 'France', volume: 1980000000, transactions: 47800000, authRate: 91.9, status: 'Healthy', lat: 46.2276, lng: 2.2137 },
    { code: 'CA', name: 'Canada', volume: 1820000000, transactions: 42300000, authRate: 93.1, status: 'Healthy', lat: 56.1304, lng: -106.3468 },
    { code: 'AU', name: 'Australia', volume: 1560000000, transactions: 36700000, authRate: 92.8, status: 'Healthy', lat: -25.2744, lng: 133.7751 },
    { code: 'JP', name: 'Japan', volume: 1430000000, transactions: 29800000, authRate: 90.4, status: 'Warning', lat: 36.2048, lng: 138.2529 },
    { code: 'IT', name: 'Italy', volume: 1290000000, transactions: 31200000, authRate: 91.2, status: 'Healthy', lat: 41.8719, lng: 12.5674 },
    { code: 'ES', name: 'Spain', volume: 1140000000, transactions: 28900000, authRate: 90.8, status: 'Healthy', lat: 40.4637, lng: -3.7492 },
    { code: 'NL', name: 'Netherlands', volume: 1020000000, transactions: 24500000, authRate: 93.5, status: 'Healthy', lat: 52.1326, lng: 5.2913 },
    { code: 'SE', name: 'Sweden', volume: 890000000, transactions: 19800000, authRate: 94.1, status: 'Healthy', lat: 60.1282, lng: 18.6435 },
    { code: 'CH', name: 'Switzerland', volume: 810000000, transactions: 17600000, authRate: 93.9, status: 'Healthy', lat: 46.8182, lng: 8.2275 },
    { code: 'BE', name: 'Belgium', volume: 720000000, transactions: 16500000, authRate: 92.3, status: 'Healthy', lat: 50.5039, lng: 4.4699 },
    { code: 'NO', name: 'Norway', volume: 680000000, transactions: 15400000, authRate: 93.7, status: 'Healthy', lat: 60.4720, lng: 8.4689 },
    { code: 'DK', name: 'Denmark', volume: 630000000, transactions: 14200000, authRate: 93.2, status: 'Healthy', lat: 56.2639, lng: 9.5018 },
    { code: 'FI', name: 'Finland', volume: 570000000, transactions: 12800000, authRate: 92.9, status: 'Healthy', lat: 61.9241, lng: 25.7482 },
    { code: 'AT', name: 'Austria', volume: 520000000, transactions: 11800000, authRate: 91.8, status: 'Healthy', lat: 47.5162, lng: 14.5501 },
    { code: 'IE', name: 'Ireland', volume: 490000000, transactions: 11200000, authRate: 93.4, status: 'Healthy', lat: 53.4129, lng: -8.2439 },
    { code: 'NZ', name: 'New Zealand', volume: 450000000, transactions: 9800000, authRate: 92.6, status: 'Healthy', lat: -40.9006, lng: 174.8860 },
    { code: 'SG', name: 'Singapore', volume: 420000000, transactions: 8900000, authRate: 91.5, status: 'Healthy', lat: 1.3521, lng: 103.8198 },
    { code: 'BR', name: 'Brazil', volume: 380000000, transactions: 8200000, authRate: 88.2, status: 'Warning', lat: -14.2350, lng: -51.9253 },
    { code: 'MX', name: 'Mexico', volume: 350000000, transactions: 7500000, authRate: 89.1, status: 'Healthy', lat: 23.6345, lng: -102.5528 },
    { code: 'IN', name: 'India', volume: 320000000, transactions: 6800000, authRate: 87.5, status: 'Warning', lat: 20.5937, lng: 78.9629 },
    { code: 'KR', name: 'South Korea', volume: 290000000, transactions: 6100000, authRate: 92.1, status: 'Healthy', lat: 35.9078, lng: 127.7669 },
    { code: 'PL', name: 'Poland', volume: 260000000, transactions: 5400000, authRate: 90.3, status: 'Healthy', lat: 51.9194, lng: 19.1451 },
    { code: 'PT', name: 'Portugal', volume: 230000000, transactions: 4800000, authRate: 91.7, status: 'Healthy', lat: 39.3999, lng: -8.2245 },
    { code: 'GR', name: 'Greece', volume: 200000000, transactions: 4200000, authRate: 89.8, status: 'Healthy', lat: 39.0742, lng: 21.8243 },
    { code: 'CZ', name: 'Czech Republic', volume: 180000000, transactions: 3800000, authRate: 91.2, status: 'Healthy', lat: 49.8175, lng: 15.4730 },
    { code: 'HU', name: 'Hungary', volume: 160000000, transactions: 3400000, authRate: 90.5, status: 'Healthy', lat: 47.1625, lng: 19.5033 },
    { code: 'RO', name: 'Romania', volume: 140000000, transactions: 3000000, authRate: 88.9, status: 'Warning', lat: 45.9432, lng: 24.9668 },
    // Additional countries with varied coordinates
    ...Array.from({ length: 126 }, (_, i) => {
        const latitudes = [35.8617, 48.3794, 41.6086, 42.7339, 46.1512, 50.0755, 52.3555, 54.5260, 56.2639, 58.5953];
        const longitudes = [104.1954, -4.8379, 21.7453, 25.3188, 14.9955, 14.4378, -1.1743, -105.2551, 9.5018, 25.0136];
        return {
            code: `C${i + 31}`,
            name: `Country ${i + 31}`,
            volume: Math.floor(120000000 / (i + 2)),
            transactions: Math.floor(2500000 / (i + 2)),
            authRate: 85 + Math.random() * 10,
            status: Math.random() > 0.15 ? 'Healthy' : 'Warning',
            lat: latitudes[i % 10] + (Math.random() - 0.5) * 20,
            lng: longitudes[i % 10] + (Math.random() - 0.5) * 40,
        };
    }),
];

// Payment methods data - Enriched with more options
export const paymentMethodsData = [
    { method: 'Credit Card', percentage: 45.2, volume: 28560000000, transactions: 589200000, icon: 'CreditCard' },
    { method: 'Debit Card', percentage: 28.4, volume: 17940000000, transactions: 364500000, icon: 'CreditCard' },
    { method: 'PayPal', percentage: 12.8, volume: 8090000000, transactions: 156700000, icon: 'Wallet' },
    { method: 'Apple Pay', percentage: 6.7, volume: 4230000000, transactions: 89200000, icon: 'Smartphone' },
    { method: 'Google Pay', percentage: 3.9, volume: 2460000000, transactions: 53400000, icon: 'Smartphone' },
    { method: 'Bank Transfer', percentage: 1.8, volume: 1140000000, transactions: 17800000, icon: 'Building2' },
    { method: 'Venmo', percentage: 0.7, volume: 440000000, transactions: 8900000, icon: 'Wallet' },
    { method: 'Amazon Pay', percentage: 0.5, volume: 320000000, transactions: 6700000, icon: 'ShoppingCart' },
];

// Decline reasons for signup payments
export const signupDeclineReasons = [
    { reason: 'Insufficient Funds', count: 1245000, percentage: 34.2, type: 'soft', volume: 289000000 },
    { reason: 'Invalid Card Number', count: 892000, percentage: 24.5, type: 'hard', volume: 214000000 },
    { reason: 'Card Expired', count: 678000, percentage: 18.6, type: 'soft', volume: 162000000 },
    { reason: 'Fraud Suspected', count: 423000, percentage: 11.6, type: 'hard', volume: 101000000 },
    { reason: 'Issuer Declined', count: 289000, percentage: 7.9, type: 'soft', volume: 69000000 },
    { reason: 'Other', count: 112000, percentage: 3.2, type: 'hard', volume: 27000000 },
];

// Decline reasons for recurring payments
export const recurringDeclineReasons = [
    { reason: 'Card Expired', count: 1567000, percentage: 38.4, type: 'soft', retryable: true, volume: 376000000 },
    { reason: 'Insufficient Funds', count: 1123000, percentage: 27.5, type: 'soft', retryable: true, volume: 269000000 },
    { reason: 'Card Lost/Stolen', count: 689000, percentage: 16.9, type: 'hard', retryable: false, volume: 165000000 },
    { reason: 'Account Closed', count: 412000, percentage: 10.1, type: 'hard', retryable: false, volume: 99000000 },
    { reason: 'Issuer Declined', count: 234000, percentage: 5.7, type: 'soft', retryable: true, volume: 56000000 },
    { reason: 'Other', count: 57000, percentage: 1.4, type: 'hard', retryable: false, volume: 14000000 },
];

// Gateway performance data - Enriched with more providers
export const gatewayData = [
    {
        name: 'Stripe',
        responseTime: 245,
        p95Latency: 420,
        successRate: 97.2,
        volume: 24580000000,
        transactions: 489200000,
        status: 'Healthy',
        incidents: 2,
    },
    {
        name: 'Adyen',
        responseTime: 198,
        p95Latency: 356,
        successRate: 96.8,
        volume: 17860000000,
        transactions: 356700000,
        status: 'Healthy',
        incidents: 1,
    },
    {
        name: 'Braintree',
        responseTime: 312,
        p95Latency: 524,
        successRate: 95.1,
        volume: 8940000000,
        transactions: 167800000,
        status: 'Warning',
        incidents: 5,
    },
    {
        name: 'PayPal',
        responseTime: 278,
        p95Latency: 467,
        successRate: 96.3,
        volume: 6720000000,
        transactions: 123400000,
        status: 'Healthy',
        incidents: 3,
    },
    {
        name: 'Square',
        responseTime: 289,
        p95Latency: 498,
        successRate: 95.7,
        volume: 4560000000,
        transactions: 89200000,
        status: 'Healthy',
        incidents: 0,
    },
    {
        name: 'Checkout.com',
        responseTime: 210,
        p95Latency: 380,
        successRate: 96.5,
        volume: 3890000000,
        transactions: 76500000,
        status: 'Healthy',
        incidents: 1,
    },
];

// Recent incidents
export const incidentsData = [
    {
        id: 1,
        gateway: 'Braintree',
        type: 'High Latency',
        severity: 'warning',
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
        duration: 1800000,
        resolved: true,
    },
    {
        id: 2,
        gateway: 'Stripe',
        type: 'Elevated Error Rate',
        severity: 'warning',
        timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
        duration: 900000,
        resolved: true,
    },
    {
        id: 3,
        gateway: 'Adyen',
        type: 'Timeout Spike',
        severity: 'info',
        timestamp: new Date(Date.now() - 3600000 * 48).toISOString(),
        duration: 600000,
        resolved: true,
    },
];

// SCA challenge data
export const scaChallengeData = [
    {
        method: 'Credit Card',
        challengeRate: 12.4,
        successRate: 87.3,
        volume: 156800000,
        challenges: 19443200,
        avgTime: 45,
    },
    {
        method: 'Debit Card',
        challengeRate: 8.9,
        successRate: 91.2,
        volume: 47000000,
        challenges: 4183000,
        avgTime: 38,
    },
    {
        method: 'Apple Pay',
        challengeRate: 3.2,
        successRate: 95.8,
        volume: 14600000,
        challenges: 467200,
        avgTime: 28,
    },
    {
        method: 'Google Pay',
        challengeRate: 2.8,
        successRate: 96.1,
        volume: 6000000,
        challenges: 168000,
        avgTime: 25,
    },
    {
        method: 'PayPal',
        challengeRate: 1.2,
        successRate: 98.4,
        volume: 23100000,
        challenges: 277200,
        avgTime: 18,
    },
];

// Retry recovery data
export const retryData = [
    { attempt: 1, recovered: 2890000, transactions: 48200, successRate: 59.6 },
    { attempt: 2, recovered: 1240000, transactions: 20800, successRate: 25.7 },
    { attempt: 3, recovered: 580000, transactions: 9800, successRate: 12.1 },
    { attempt: 4, recovered: 140000, transactions: 2400, successRate: 2.6 },
];

// Token type distribution
export const tokenizationData = {
    networkTokens: { count: 2145000, percentage: 48.7, volume: 122400000 },
    gatewayTokens: { count: 1234000, percentage: 28.0, volume: 70400000 },
    legacyTokens: { count: 489000, percentage: 11.0, volume: 27600000 },
    nonTokenized: { count: 542000, percentage: 12.3, volume: 30800000 },
};

// Card updater data
export const cardUpdaterData = {
    currentCards: 3456000,
    expiredCards: 892000,
    updateSuccess: 7845,
    updateFailed: 1234,
    failureReasons: [
        { reason: 'Card Cancelled', count: 456, percentage: 37.0 },
        { reason: 'Account Closed', count: 345, percentage: 28.0 },
        { reason: 'Issuer Not Supported', count: 234, percentage: 19.0 },
        { reason: 'No Update Available', count: 123, percentage: 10.0 },
        { reason: 'Other', count: 76, percentage: 6.0 },
    ],
};

// Account Updater type breakdown (PAN vs Expiration updates)
export const accountUpdaterTypeData = [
    { type: 'Card Number (PAN) Updates', count: 4707, percentage: 60.0 },
    { type: 'Expiration Date Updates', count: 3138, percentage: 40.0 },
];

// Fraud rules data
export const fraudRulesData = [
    {
        rule: 'Velocity Check',
        blocks: 523,
        volume: 1245000,
        falsePositives: 12,
        accuracy: 97.7,
    },
    {
        rule: 'Geographic Mismatch',
        blocks: 412,
        volume: 982000,
        falsePositives: 8,
        accuracy: 98.1,
    },
    {
        rule: 'High Risk BIN',
        blocks: 298,
        volume: 710000,
        falsePositives: 5,
        accuracy: 98.3,
    },
    {
        rule: 'Suspicious Pattern',
        blocks: 156,
        volume: 372000,
        falsePositives: 3,
        accuracy: 98.1,
    },
    {
        rule: 'Blacklist Match',
        blocks: 67,
        volume: 160000,
        falsePositives: 0,
        accuracy: 100.0,
    },
];

// Chargeback data
export const chargebackData = [
    { reason: 'Fraudulent Transaction', count: 89000, amount: 21340000, winRate: 34.8, status: 'High Risk' },
    { reason: 'Product Not Received', count: 67000, amount: 16080000, winRate: 67.2, status: 'Medium Risk' },
    { reason: 'Product Not as Described', count: 45000, amount: 10800000, winRate: 55.6, status: 'Medium Risk' },
    { reason: 'Duplicate Charge', count: 23000, amount: 5520000, winRate: 82.6, status: 'Low Risk' },
    { reason: 'Cancelled Subscription', count: 10000, amount: 2400000, winRate: 70.0, status: 'Low Risk' },
];

// Refund data
export const refundData = [
    { reason: 'Customer Request', count: 892000, amount: 214080000, percentage: 48.9 },
    { reason: 'Product Defect', count: 456000, amount: 109440000, percentage: 25.0 },
    { reason: 'Service Issue', count: 289000, amount: 69360000, percentage: 15.9 },
    { reason: 'Billing Error', count: 134000, amount: 32160000, percentage: 7.3 },
    { reason: 'Other', count: 52000, amount: 12480000, percentage: 2.9 },
];

// Time series data for charts
export const authRateTrend = generateTimeSeries(365, 92.4, 0.03);
export const renewalTrend = generateTimeSeries(365, 89.7, 0.04);
export const scaTrend = generateTimeSeries(365, 8.7, 0.15);

// Additional time-series data for enhanced charts

// Time-to-recovery data (by retry attempt count)
export const timeToRecoveryData = [
    { attempt: 'Attempt 1', transactions: 48200, revenue: 2890000 },
    { attempt: 'Attempt 2', transactions: 20800, revenue: 1240000 },
    { attempt: 'Attempt 3', transactions: 9800, revenue: 580000 },
    { attempt: 'Attempt 4', transactions: 2400, revenue: 140000 },
];

// Card status over time (30 days)
export const cardStatusTrend = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    current: 3456000 + Math.floor((Math.random() - 0.5) * 50000),
    expired: 892000 + Math.floor((Math.random() - 0.5) * 20000),
}));

// Update success rate trend (30 days)
export const updateSuccessTrend = generateTimeSeries(30, 86.4, 0.05);

// Gateway response time trends (24 hours)
export const gatewayResponseTrends = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    stripe: 245 + Math.floor((Math.random() - 0.5) * 100),
    adyen: 198 + Math.floor((Math.random() - 0.5) * 80),
    braintree: 312 + Math.floor((Math.random() - 0.5) * 150),
}));

// Tokenization migration over time (6 months)
export const tokenizationMigrationTrend = Array.from({ length: 6 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (5 - i));
    return {
        month: month.toLocaleDateString('en-US', { month: 'short' }),
        networkTokens: 1500000 + i * 100000,
        gatewayTokens: 1100000 + i * 20000,
        legacyTokens: 600000 - i * 18000,
        nonTokenized: 800000 - i * 43000,
    };
});

// Token type auth rates comparison
export const tokenAuthRates = [
    { type: 'Network Tokens', authRate: 94.2 },
    { type: 'Gateway Tokens', authRate: 91.8 },
    { type: 'Legacy Tokens', authRate: 89.3 },
    { type: 'Non-tokenized', authRate: 87.1 },
];

// Risk score distribution (histogram data)
export const riskScoreDistribution = [
    { range: '0-20', count: 145 },
    { range: '20-40', count: 234 },
    { range: '40-60', count: 389 },
    { range: '60-80', count: 456 },
    { range: '80-100', count: 232 },
];

// Fraud trend over time (1 year)
export const fraudTrendData = Array.from({ length: 365 }, (_, i) => ({
    date: new Date(Date.now() - (364 - i) * 86400000).toISOString().split('T')[0],
    blockedCount: 1456 + Math.floor((Math.random() - 0.5) * 200), // Changed key to match component
    volume: 3470000 + Math.floor((Math.random() - 0.5) * 500000),
}));

// Chargeback trend (6 months)
export const chargebackTrendData = Array.from({ length: 6 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (5 - i));
    return {
        month: month.toLocaleDateString('en-US', { month: 'short' }),
        count: 234 + Math.floor((Math.random() - 0.5) * 40),
        amount: 56100 + Math.floor((Math.random() - 0.5) * 10000),
    };
});

// Win rate trend (6 months)
export const winRateTrendData = Array.from({ length: 6 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (5 - i));
    return {
        month: month.toLocaleDateString('en-US', { month: 'short' }),
        winRate: 58.3 + (Math.random() - 0.5) * 8,
    };
});

// Refund trend (30 days)
export const refundTrendData = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    count: 1823 + Math.floor((Math.random() - 0.5) * 200),
    amount: 437500 + Math.floor((Math.random() - 0.5) * 50000),
}));

// Refund type split (30 days)
export const refundTypeSplit = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    full: 1200 + Math.floor((Math.random() - 0.5) * 150),
    partial: 623 + Math.floor((Math.random() - 0.5) * 80),
}));

// Recovered Revenue Data
export const recoveredRevenueData = {
    totalRecovered: 2300000,
    recoveryRate: 68.5,
    activeEvents: 15420,
    monthToDate: 140568,
    previousYearMonthToDate: 154725,
    mtdGrowth: -9.1,
};

// Comparison data for line chart (Current vs Previous Year)
export const recoveredRevenueComparison = Array.from({ length: 12 }, (_, i) => {
    const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const month = months[i];

    // Base curve with growth
    const baseValue = 50000 + (i * 10000);
    const seasonality = [1.0, 1.1, 1.2, 0.9, 1.0, 1.1, 1.3, 1.4, 1.5, 1.8, 1.6, 2.2];

    return {
        month,
        currentYear: Math.round(baseValue * seasonality[i] * 1.2), // 20% growth
        previousYear: Math.round(baseValue * seasonality[i]),
    };
});

// Categories for recovery
const recoveryCategories = [
    'Account Updater',
    'Expired Card Management',
    'Intelligent Retries',
    'Customer Updates (Dunning)',
    'Backup Payment Method',
    'External Recovery'
];

// Total breakdown for horizontal bar
export const recoveryBreakdownTotal = [
    { category: 'Account Updater', amount: 550000, color: '#1a9496' },
    { category: 'Expired Card Management', amount: 150000, color: '#561a68' },
    { category: 'Intelligent Retries', amount: 1300000, color: '#5d78d6' },
    { category: 'Customer Updates (Dunning)', amount: 300000, color: '#dbeafe' },
];

// Monthly breakdown for stacked bar chart
export const recoveryBreakdownOverTime = Array.from({ length: 12 }, (_, i) => {
    const months = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
    const month = months[i];
    const growth = 1 + (i * 0.15); // Growth over time

    return {
        month,
        'Account Updater': Math.round(30000 * growth),
        'Expired Card Management': Math.round(10000 * growth),
        'Intelligent Retries': Math.round(80000 * growth),
        'Customer Updates': Math.round(15000 * growth),
        'Backup Payment Method': Math.round(5000 * growth),
        'External Recovery': Math.round(2000 * growth),
    };
});

// Keep old strategy data for backward compatibility if needed, or remove if unused
export const recoveryStrategyData = [
    { strategy: 'Account Updater', amount: 550000, percentage: 24 },
    { strategy: 'Expired Card Management', amount: 150000, percentage: 6.5 },
    { strategy: 'Intelligent Retries', amount: 1300000, percentage: 56.5 },
    { strategy: 'Customer Updates', amount: 300000, percentage: 13 },
];

// KPI data for home dashboard
export const kpiData = {
    signupAuthRate: {
        value: 92.4,
        trend: 2.1,
        subMetric: '4.2M successful signups',
        icon: 'UserCheck',
    },
    renewalAuthRate: {
        value: 89.7,
        trend: 1.8,
        subMetric: '3.8M successful renewals',
        icon: 'RefreshCw',
    },
    globalCoverage: {
        value: 156,
        trend: 3.2,
        subMetric: 'countries supported',
        icon: 'Globe',
    },
    retryRecovery: {
        value: 4850000,
        trend: 8.5,
        subMetric: '81.2K transactions recovered',
        icon: 'RotateCcw',
    },
    cardUpdates: {
        value: 7845,
        trend: 12.1,
        subMetric: 'cards updated this month',
        icon: 'CreditCard',
    },
    gatewayHealth: {
        value: 96.4,
        status: 'Healthy',
        subMetric: '251.2M transactions processed',
        icon: 'Activity',
    },
    scaChallengeRate: {
        value: 8.7,
        trend: 1.2,
        subMetric: '24.5M challenges issued',
        icon: 'Shield',
    },
    tokenizationRate: {
        value: 87.7,
        trend: 5.3,
        subMetric: '3.9M tokens active',
        icon: 'Key',
    },
    fraudBlocks: {
        value: 1456,
        trend: -3.1,
        subMetric: '$3.47M blocked',
        icon: 'ShieldAlert',
        inverse: true,
    },
    gatewayFraudDeclines: {
        value: 892,
        trend: -5.2,
        subMetric: 'hard declines from gateway',
        icon: 'AlertOctagon',
        inverse: true,
    },
    chargebacks: {
        value: 234,
        trend: -0.8,
        subMetric: '$56.1K disputed',
        icon: 'AlertTriangle',
        inverse: true,
    },
    refunds: {
        value: 1823,
        trend: 0.3,
        subMetric: '$437.5K refunded',
        icon: 'DollarSign',
        inverse: true,
    },
    recoveredRevenue: {
        value: 1250000,
        trend: 5.4,
        subMetric: '$1.25M recovered',
        icon: 'PiggyBank',
    },
};

// Payment Authorization Data (9.2)
export const paymentAuthData = {
    overall: { authRate: 91.8, trend: 1.5, volume: 45200000, previousRate: 90.4 },
    signUp: { authRate: 92.4, trend: 2.1, volume: 28500000, previousRate: 90.6 },
    recurring: { authRate: 89.7, trend: 0.8, volume: 16700000, previousRate: 89.0 }
};

export const authRateOverTime = generateTimeSeries(30, 91.8, 0.02);

export const paymentMethodSuccessRates = [
    { method: 'Visa', authRate: 93.2, volume: 18500000 },
    { method: 'Mastercard', authRate: 92.8, volume: 15200000 },
    { method: 'American Express', authRate: 91.4, volume: 8900000 },
    { method: 'Discover', authRate: 90.6, volume: 2600000 }
];

export const gatewaySuccessRates = [
    { gateway: 'Stripe', authRate: 94.1, volume: 24580000 },
    { gateway: 'Adyen', authRate: 93.6, volume: 17860000 },
    { gateway: 'Braintree', authRate: 91.2, volume: 8940000 },
    { gateway: 'PayPal', authRate: 92.8, volume: 6720000 }
];

export const cardBinSuccessRates = [
    { bin: '411111', cardType: 'Visa Credit', authRate: 94.5, volume: 5200000 },
    { bin: '542418', cardType: 'Mastercard Credit', authRate: 93.8, volume: 4800000 },
    { bin: '378282', cardType: 'Amex', authRate: 92.1, volume: 3200000 },
    { bin: '601100', cardType: 'Discover', authRate: 91.4, volume: 2100000 },
    { bin: '555555', cardType: 'Mastercard Debit', authRate: 92.6, volume: 3800000 },
    { bin: '424242', cardType: 'Visa Debit', authRate: 93.2, volume: 4200000 },
    { bin: '371449', cardType: 'Amex Corporate', authRate: 91.8, volume: 2800000 },
    { bin: '651111', cardType: 'Discover Debit', authRate: 90.9, volume: 1900000 },
    { bin: '510510', cardType: 'Mastercard Prepaid', authRate: 89.5, volume: 1500000 },
    { bin: '450000', cardType: 'Visa Business', authRate: 93.7, volume: 3600000 }
];

export const paymentDeclineReasons = [
    { reason: 'Insufficient Funds', type: 'Soft', count: 1245000, percentage: 28.4, volume: 289000000 },
    { reason: 'Card Expired', type: 'Soft', count: 1120000, percentage: 25.6, volume: 268000000 },
    { reason: 'Invalid Card Number', type: 'Hard', count: 892000, percentage: 20.4, volume: 214000000 },
    { reason: 'Fraud Suspected', type: 'Hard', count: 523000, percentage: 11.9, volume: 125000000 },
    { reason: 'Issuer Declined', type: 'Soft', count: 389000, percentage: 8.9, volume: 93000000 },
    { reason: 'CVV Mismatch', type: 'Hard', count: 156000, percentage: 3.6, volume: 37000000 },
    { reason: 'Other', type: 'Hard', count: 52000, percentage: 1.2, volume: 12000000 }
];

// Account Updater Recovery Data (9.3)
export const accountUpdaterRecoveryData = {
    successfulUpdates: 7845,
    expiredCards: 892000,
    revenueAtRisk: 12450000,
    revenueRecovered: 8920000,
    recoveryRate: 71.6
};

export const updatesOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    updates: 250 + Math.floor((Math.random() - 0.5) * 80)
}));

export const updateTypeDistribution = [
    { type: 'Card Number', count: 4707, percentage: 60.0 },
    { type: 'Expiration Date', count: 3138, percentage: 40.0 }
];

export const updatesByCardType = [
    { cardType: 'Visa', count: 3530, percentage: 45.0 },
    { cardType: 'Mastercard', count: 2746, percentage: 35.0 },
    { cardType: 'American Express', count: 1177, percentage: 15.0 },
    { cardType: 'Discover', count: 392, percentage: 5.0 }
];

// Backup Gateway Recovery Data (9.4)
export const backupGatewayRecoveryData = {
    successfulTransactions: 12450,
    attemptedTransactions: 18900,
    revenueAtRisk: 5230000,
    revenueRecovered: 3140000,
    recoveryRate: 60.0
};

export const backupGatewayOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    successful: 400 + Math.floor((Math.random() - 0.5) * 100)
}));

export const backupGatewayDetails = [
    { cardType: 'Visa', initialGateway: 'Stripe', backupGateway: 'Adyen', attempted: 5200, successful: 3120, percentage: 28.5, recovered: 890000 },
    { cardType: 'Mastercard', initialGateway: 'Braintree', backupGateway: 'Stripe', attempted: 4800, successful: 2880, percentage: 26.3, recovered: 780000 },
    { cardType: 'American Express', initialGateway: 'Adyen', backupGateway: 'Stripe', attempted: 3200, successful: 1920, percentage: 17.5, recovered: 520000 },
    { cardType: 'Visa Debit', initialGateway: 'Stripe', backupGateway: 'Checkout.com', attempted: 2900, successful: 1740, percentage: 15.9, recovered: 470000 },
    { cardType: 'Mastercard Debit', initialGateway: 'PayPal', backupGateway: 'Stripe', attempted: 2800, successful: 1790, percentage: 11.8, recovered: 480000 }
];

// Payment Retry Recovery Data (9.5)
export const paymentRetryRecoveryData = {
    successfulTransactions: 81200,
    attemptedTransactions: 130000,
    revenueAtRisk: 7820000,
    revenueRecovered: 4850000,
    recoveryRate: 62.0
};

export const retrySuccessOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    successful: 2600 + Math.floor((Math.random() - 0.5) * 400)
}));

export const retryAuthRateByAttempt = [
    { attempt: '1st Retry', authRate: 59.6, count: 48200 },
    { attempt: '2nd Retry', authRate: 25.7, count: 20800 },
    { attempt: '3rd Retry', authRate: 12.1, count: 9800 },
    { attempt: '4th Retry', authRate: 2.6, count: 2400 }
];

// Customer Authentications Data (9.7)
export const customerAuthData = {
    challenges: 24538400,
    challengeTrend: 3.1,
    completions: 21888230,
    completionTrend: 4.2,
    successRate: 89.2
};

export const authChallengesOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    challenges: 800000 + Math.floor((Math.random() - 0.5) * 100000)
}));

export const authCompletionsOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    completions: 710000 + Math.floor((Math.random() - 0.5) * 90000)
}));

export const authChallengeDistribution = [
    { method: 'Card 3DS', challenges: 19443200, percentage: 79.2 },
    { method: 'Klarna', challenges: 2453840, percentage: 10.0 },
    { method: 'PayPal', challenges: 1471304, percentage: 6.0 },
    { method: 'Apple Pay', challenges: 736652, percentage: 3.0 },
    { method: 'Other', challenges: 433292, percentage: 1.8 }
];

export const authSuccessRates = [
    { method: 'Card 3DS', successRate: 87.3, challenges: 19443200, completions: 16971913 },
    { method: 'Klarna', successRate: 92.1, challenges: 2453840, completions: 2260086 },
    { method: 'PayPal', successRate: 95.4, challenges: 1471304, completions: 1403624 },
    { method: 'Apple Pay', successRate: 96.8, challenges: 736652, completions: 713079 },
    { method: 'Other', successRate: 88.5, challenges: 433292, percentages: 383463 }
];

export const authenticationDetails = [
    { authType: 'Card 3DS', gateway: 'Stripe', authProvider: 'Stripe 3DS', challenges: 8500000, completions: 7395000, successRate: 87.0 },
    { authType: 'Card 3DS', gateway: 'Adyen', authProvider: 'Adyen 3DS', challenges: 6800000, completions: 5984000, successRate: 88.0 },
    { authType: 'Card 3DS', gateway: 'Braintree', authProvider: 'Braintree 3DS', challenges: 4143200, completions: 3596992, successRate: 86.8 },
    { authType: 'Klarna', gateway: 'Stripe', authProvider: 'Stripe (Wrapper)', challenges: 1471304, completions: 1355101, successRate: 92.1 },
    { authType: 'PayPal', gateway: 'PayPal', authProvider: 'PayPal Native', challenges: 1471304, completions: 1403624, successRate: 95.4 },
    { authType: 'Apple Pay', gateway: 'Stripe', authProvider: 'Apple', challenges: 589322, completions: 570423, successRate: 96.8 },
    { authType: 'Apple Pay', gateway: 'Adyen', authProvider: 'Apple', challenges: 147330, completions: 142656, successRate: 96.8 }
];

// Enhanced Fraud Data (9.8)
export const fraudBlocksData = {
    blockedTransactions: 1456,
    trend: -3.1,
    blockedVolume: 3470000,
    avgRiskScore: 23.4,
    riskScoreTrend: -1.2
};

export const avgRiskScoreOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    avgScore: 23.4 + (Math.random() - 0.5) * 5
}));

// Enhanced Refund Data (9.9)
export const refundsDetailData = {
    refundTransactions: 1823,
    transactionTrend: 0.3,
    refundVolume: 437500,
    volumeTrend: 0.5,
    avgRefund: 240
};

export const refundTransactionsOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    transactions: 1823 + Math.floor((Math.random() - 0.5) * 200)
}));

export const refundVolumeOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    volume: 437500 + Math.floor((Math.random() - 0.5) * 50000)
}));

// Enhanced Chargeback Data (9.10)
export const chargebacksDetailData = {
    chargebackTransactions: 234,
    transactionTrend: -0.8,
    chargebackVolume: 56100,
    volumeTrend: -1.2,
    winRate: 58.3
};

export const chargebackTransactionsOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    transactions: 234 + Math.floor((Math.random() - 0.5) * 40)
}));

export const chargebackVolumeOverTime = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    volume: 56100 + Math.floor((Math.random() - 0.5) * 10000)
}));

export const chargebackDetails = [
    { bin: '411111', cardType: 'Visa Credit', gateway: 'Stripe', count: 89, percentage: 38.0, volume: 21340 },
    { bin: '542418', cardType: 'Mastercard Credit', gateway: 'Adyen', count: 67, percentage: 28.6, volume: 16080 },
    { bin: '378282', cardType: 'Amex', gateway: 'Braintree', count: 45, percentage: 19.2, volume: 10800 },
    { bin: '424242', cardType: 'Visa Debit', gateway: 'Stripe', count: 23, percentage: 9.8, volume: 5520 },
    { bin: '555555', cardType: 'Mastercard Debit', gateway: 'PayPal', count: 10, percentage: 4.4, volume: 2400 }
];

// Export all data
export default {
    countriesData,
    paymentMethodsData,
    signupDeclineReasons,
    recurringDeclineReasons,
    gatewayData,
    incidentsData,
    scaChallengeData,
    retryData,
    tokenizationData,
    cardUpdaterData,
    fraudRulesData,
    chargebackData,
    refundData,
    authRateTrend,
    renewalTrend,
    scaTrend,
    kpiData,
    timeToRecoveryData,
    cardStatusTrend,
    updateSuccessTrend,
    gatewayResponseTrends,
    tokenizationMigrationTrend,
    tokenAuthRates,
    riskScoreDistribution,
    fraudTrendData,
    chargebackTrendData,
    winRateTrendData,
    refundTrendData,
    refundTypeSplit,
    recoveredRevenueData,
    recoveryStrategyData,
    recoveredRevenueComparison,
    recoveryBreakdownTotal,
    recoveryBreakdownOverTime,
    accountUpdaterTypeData,
    // New data exports
    paymentAuthData,
    authRateOverTime,
    paymentMethodSuccessRates,
    gatewaySuccessRates,
    cardBinSuccessRates,
    paymentDeclineReasons,
    accountUpdaterRecoveryData,
    updatesOverTime,
    updateTypeDistribution,
    updatesByCardType,
    backupGatewayRecoveryData,
    backupGatewayOverTime,
    backupGatewayDetails,
    paymentRetryRecoveryData,
    retrySuccessOverTime,
    retryAuthRateByAttempt,
    customerAuthData,
    authChallengesOverTime,
    authCompletionsOverTime,
    authChallengeDistribution,
    authSuccessRates,
    authenticationDetails,
    fraudBlocksData,
    avgRiskScoreOverTime,
    refundsDetailData,
    refundTransactionsOverTime,
    refundVolumeOverTime,
    chargebacksDetailData,
    chargebackTransactionsOverTime,
    chargebackVolumeOverTime,
    chargebackDetails,
};
