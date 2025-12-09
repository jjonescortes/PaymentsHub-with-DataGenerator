// Utility functions for filtering dashboard data

/**
 * Filter data by time range
 * @param {Array} data - Array of data objects with date field
 * @param {string} timeRange - '7 days', '30 days', '90 days', '1 year'
 * @returns {Array} Filtered data
 */
export function filterByTimeRange(data, timeRange) {
    if (!data || !Array.isArray(data) || timeRange === 'All Time') {
        return data;
    }

    const now = new Date();
    let daysToSubtract = 30; // default

    switch (timeRange) {
        case '7 days':
            daysToSubtract = 7;
            break;
        case '30 days':
            daysToSubtract = 30;
            break;
        case '90 days':
            daysToSubtract = 90;
            break;
        case '1 year':
            daysToSubtract = 365;
            break;
        default:
            return data;
    }

    const cutoffDate = new Date(now);
    cutoffDate.setDate(cutoffDate.getDate() - daysToSubtract);

    return data.filter(item => {
        if (!item.date) return true;
        const itemDate = new Date(item.date);
        return itemDate >= cutoffDate;
    });
}

/**
 * Filter countries data by country code
 * @param {Array} countries - Array of country objects
 * @param {string} countryFilter - Country code or 'All Countries'
 * @returns {Array} Filtered countries
 */
export function filterByCountry(countries, countryFilter) {
    if (!countries || !Array.isArray(countries) || countryFilter === 'All Countries') {
        return countries;
    }

    // Match by both code and name to support different filter formats
    return countries.filter(country =>
        country.code === countryFilter || country.name === countryFilter
    );
}

/**
 * Filter data by gateway
 * @param {Array} data - Array of data objects
 * @param {string} gateway - Gateway name or 'Any'
 * @returns {Array} Filtered data
 */
export function filterByGateway(data, gateway) {
    if (!data || !Array.isArray(data) || gateway === 'Any') {
        return data;
    }

    return data.filter(item => {
        if (item.gateway) return item.gateway === gateway;
        if (item.name) return item.name === gateway;
        return true;
    });
}

/**
 * Filter data by payment type
 * @param {Array} data - Array of data objects
 * @param {string} paymentType - Payment type or 'All Types'
 * @returns {Array} Filtered data
 */
export function filterByPaymentType(data, paymentType) {
    if (!data || !Array.isArray(data) || paymentType === 'All Types') {
        return data;
    }

    return data.filter(item => {
        if (item.method) return item.method === paymentType;
        if (item.type) return item.type === paymentType;
        return true;
    });
}

/**
 * Apply all filters to data
 * @param {Array} data - Array of data objects
 * @param {Object} filters - Filter object with timeRange, country, gateway, paymentType
 * @returns {Array} Filtered data
 */
export function applyAllFilters(data, filters) {
    if (!data || !Array.isArray(data)) return data;

    let filtered = data;

    if (filters.timeRange) {
        filtered = filterByTimeRange(filtered, filters.timeRange);
    }

    if (filters.country) {
        filtered = filterByCountry(filtered, filters.country);
    }

    if (filters.gateway) {
        filtered = filterByGateway(filtered, filters.gateway);
    }

    if (filters.paymentType) {
        filtered = filterByPaymentType(filtered, filters.paymentType);
    }

    return filtered;
}

/**
 * Calculate aggregated metrics from filtered data
 * @param {Array} data - Filtered data array
 * @returns {Object} Aggregated metrics
 */
export function calculateMetrics(data) {
    if (!data || !Array.isArray(data) || data.length === 0) {
        return {
            totalVolume: 0,
            totalTransactions: 0,
            avgAuthRate: 0,
            count: 0
        };
    }

    const totalVolume = data.reduce((sum, item) => sum + (item.volume || 0), 0);
    const totalTransactions = data.reduce((sum, item) => sum + (item.transactions || 0), 0);
    const avgAuthRate = data.reduce((sum, item) => sum + (item.authRate || 0), 0) / data.length;

    return {
        totalVolume,
        totalTransactions,
        avgAuthRate,
        count: data.length
    };
}

/**
 * Adjust trend data based on active filters (Mock filtering for aggregate trends)
 * @param {Array} data - Trend data array
 * @param {Object} filters - Active filters
 * @returns {Array} Adjusted data
 */
export function adjustTrendData(data, filters) {
    if (!data || !Array.isArray(data)) return data;

    let multiplier = 1;

    if (filters?.country && filters.country !== 'All Countries') {
        multiplier *= 0.15; // Simulate single country volume
    }

    if (filters?.gateway && filters.gateway !== 'Any') {
        multiplier *= 0.25; // Simulate single gateway volume
    }

    if (filters?.paymentType && filters.paymentType !== 'All Types') {
        multiplier *= 0.3; // Simulate single payment type volume
    }

    if (multiplier === 1) return data;

    return data.map(item => {
        // Add deterministic variance based on value to keep shape but change details
        const variance = 0.9 + (item.value % 20) / 100;
        return {
            ...item,
            value: item.value * multiplier * variance
        };
    });
}

/**
 * Get a multiplier to simulate filtering effects on static mock data
 * @param {Object} filters - Active filters
 * @returns {number} Multiplier (default 1.0)
 */
export function getFilterMultiplier(filters) {
    let multiplier = 1.0;

    // Time Range
    if (filters?.timeRange) {
        switch (filters.timeRange) {
            case '7 days': multiplier *= 0.23; break;
            case '30 days': multiplier *= 1.0; break;
            case '90 days': multiplier *= 2.9; break;
            case '1 year': multiplier *= 11.5; break;
            default: break;
        }
    }

    // Country
    if (filters?.country && filters.country !== 'All Countries' && filters.country !== 'All') {
        multiplier *= 0.15; // Assume single country is ~15% of total
    }

    // Gateway
    if (filters?.gateway && filters.gateway !== 'Any' && filters.gateway !== 'All') {
        multiplier *= 0.35; // Assume single gateway is ~35% of total
    }

    // Payment Type
    if (filters?.paymentType && filters.paymentType !== 'All Types' && filters.paymentType !== 'All') {
        multiplier *= 0.45; // Assume single payment type is ~45% of total
    }

    return multiplier;
}

/**
 * Adjust static metrics object based on filters
 * @param {Object} data - Static mock data object (nested or flat)
 * @param {Object} filters - Active filters
 * @returns {Object} Adjusted data
 */
export function adjustMetrics(data, filters) {
    if (!data) return data;
    const multiplier = getFilterMultiplier(filters);

    if (multiplier === 1.0) return data;

    // Deep clone to avoid mutating mockData
    const adjusted = JSON.parse(JSON.stringify(data));

    // Helper to traverse and adjust numbers
    const traverseAndAdjust = (obj) => {
        for (const key in obj) {
            if (typeof obj[key] === 'object' && obj[key] !== null) {
                traverseAndAdjust(obj[key]);
            } else if (typeof obj[key] === 'number') {
                // Adjust Volume, Transactions, Value
                if (key === 'volume' || key === 'value' || key === 'transactions' || key === 'revenueRecovered' || key === 'revenueAtRisk') {
                    obj[key] = Math.round(obj[key] * multiplier);
                }
                // Slight jitter for rates/trends to make it feel "real"
                if (key === 'authRate' || key === 'trend' || key === 'successRate' || key === 'recoveryRate') {
                    // Jitter by +/- 5% relative to original value
                    const jitter = 0.95 + (Math.random() * 0.1);
                    // Don't multiply rates by the Volume multiplier, just jitter them
                    obj[key] = Number((obj[key] * jitter).toFixed(1));
                }
            }
        }
    };

    traverseAndAdjust(adjusted);
    return adjusted;
}

/**
 * Filter payment methods data for Pie Chart
 * @param {Array} data - Payment methods array
 * @param {string} filterMethod - Selected payment method filter
 * @returns {Array} Filtered/Highlighted data
 */
export function filterPaymentMethods(data, filterMethod) {
    if (!data) return [];
    if (!filterMethod || filterMethod === 'All' || filterMethod === 'All Types') return data;

    // If a specific method is selected, we could:
    // 1. Show only that slice (100%) -> boring
    // 2. Highlight that slice -> better
    // 3. Filter list to show just that one -> explicit

    // Returning just the one item makes the pie chart a single circle, which confirms "filtering".
    return data.filter(item =>
        item.method === filterMethod || item.type === filterMethod
    );
}
