import React from 'react';
import './Button.css';

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    onClick,
    type = 'button',
    className = ''
}) {
    const classes = `button button-${variant} button-${size} ${className}`;

    return (
        <button
            className={classes}
            onClick={onClick}
            disabled={disabled}
            type={type}
        >
            {children}
        </button>
    );
}
