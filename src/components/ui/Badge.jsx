import React from 'react';
import './Badge.css';

export default function Badge({ children, variant = 'neutral', size = 'md' }) {
    const classes = `badge badge-${variant} badge-${size}`;

    return (
        <span className={classes}>
            {children}
        </span>
    );
}
