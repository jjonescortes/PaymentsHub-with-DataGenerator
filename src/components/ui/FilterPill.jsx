import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import './FilterPill.css';

export default function FilterPill({ label, options, value, onChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (option) => {
        onChange(option);
        setIsOpen(false);
    };

    return (
        <div className="filter-pill" ref={dropdownRef}>
            <button
                className="filter-pill-button"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="filter-pill-label">{label}:</span>
                <span className="filter-pill-value">{value}</span>
                <ChevronDown size={16} className={`filter-pill-icon ${isOpen ? 'open' : ''}`} />
            </button>

            {isOpen && (
                <div className="filter-pill-dropdown">
                    {options.map((option) => (
                        <button
                            key={option}
                            className={`filter-pill-option ${option === value ? 'active' : ''}`}
                            onClick={() => handleSelect(option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
