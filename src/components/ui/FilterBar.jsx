import React from 'react';
import FilterPill from './FilterPill';
import './FilterBar.css';

export default function FilterBar({ filters = {}, onFilterChange, config = [] }) {
    if (config.length === 0) return null;

    return (
        <div className="filter-bar">
            <div className="filter-bar-label">Filters:</div>
            <div className="filter-bar-pills">
                {config.map((filterConfig) => (
                    <FilterPill
                        key={filterConfig.name}
                        label={filterConfig.label}
                        options={filterConfig.options}
                        value={filters[filterConfig.name]}
                        onChange={(value) => onFilterChange(filterConfig.name, value)}
                    />
                ))}
            </div>
        </div>
    );
}
