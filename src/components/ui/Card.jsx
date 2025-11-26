import React from 'react';
import './Card.css';

export default function Card({ children, className = '', hover = false, onClick }) {
    const classes = `card ${hover ? 'card-hover' : ''} ${className}`;

    return (
        <div className={classes} onClick={onClick}>
            {children}
        </div>
    );
}
