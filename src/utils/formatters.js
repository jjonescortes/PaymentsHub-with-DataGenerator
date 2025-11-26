// Utility functions for formatting data

/**
 * Format currency values
 * @param {number} value - The value to format
 * @param {boolean} abbreviated - Whether to abbreviate large numbers
 * @returns {string} Formatted currency string
 */
export function formatCurrency(value, abbreviated = false) {
    if (abbreviated) {
        if (value >= 1000000) {
            return `$${(value / 1000000).toFixed(2)}M`;
        }
        if (value >= 1000) {
            return `$${(value / 1000).toFixed(1)}K`;
        }
    }

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(value);
}

/**
 * Format percentage values
 * @param {number} value - The value to format (0-100)
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage string
 */
export function formatPercentage(value, decimals = 1) {
    return `${value.toFixed(decimals)}%`;
}

/**
 * Format trend indicator
 * @param {number} value - The trend value
 * @param {boolean} inverse - Whether lower is better
 * @returns {object} Trend object with direction, value, and color
 */
export function formatTrend(value, inverse = false) {
    const isPositive = value > 0;
    const direction = isPositive ? 'up' : 'down';

    // Determine color based on direction and inverse flag
    let color;
    if (inverse) {
        color = isPositive ? 'danger' : 'success';
    } else {
        color = isPositive ? 'success' : 'danger';
    }

    return {
        direction,
        value: Math.abs(value),
        color,
        formatted: `${isPositive ? '+' : '-'}${Math.abs(value).toFixed(1)}%`,
    };
}

/**
 * Abbreviate large numbers
 * @param {number} value - The value to abbreviate
 * @returns {string} Abbreviated number string
 */
export function abbreviateNumber(value) {
    if (value >= 1000000000) {
        return `${(value / 1000000000).toFixed(1)}B`;
    }
    if (value >= 1000000) {
        return `${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
        return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toString();
}

/**
 * Format number with commas
 * @param {number} value - The value to format
 * @returns {string} Formatted number string
 */
export function formatNumber(value) {
    return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Format date
 * @param {Date|string} date - The date to format
 * @param {string} format - The format type ('short', 'long', 'time')
 * @returns {string} Formatted date string
 */
export function formatDate(date, format = 'short') {
    const d = typeof date === 'string' ? new Date(date) : date;

    switch (format) {
        case 'short':
            return new Intl.DateTimeFormat('en-US', {
                month: 'short',
                day: 'numeric',
            }).format(d);
        case 'long':
            return new Intl.DateTimeFormat('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
            }).format(d);
        case 'time':
            return new Intl.DateTimeFormat('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
            }).format(d);
        case 'datetime':
            return new Intl.DateTimeFormat('en-US', {
                month: 'short',
                day: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
            }).format(d);
        default:
            return d.toLocaleDateString('en-US');
    }
}

/**
 * Format duration in milliseconds
 * @param {number} ms - Duration in milliseconds
 * @returns {string} Formatted duration string
 */
export function formatDuration(ms) {
    if (ms < 1000) {
        return `${ms}ms`;
    }
    if (ms < 60000) {
        return `${(ms / 1000).toFixed(1)}s`;
    }
    return `${Math.floor(ms / 60000)}m ${Math.floor((ms % 60000) / 1000)}s`;
}

/**
 * Get relative time string
 * @param {Date|string} date - The date to compare
 * @returns {string} Relative time string
 */
export function getRelativeTime(date) {
    const d = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffMs = now - d;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return formatDate(d, 'short');
}
