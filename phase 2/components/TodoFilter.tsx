/**
 * TodoFilter Component
 * Filter buttons for todos (All, Active, Completed)
 */

'use client';

import React from 'react';
import type { FilterType } from '@/types';

interface TodoFilterProps {
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
    counts: {
        all: number;
        active: number;
        completed: number;
    };
}

export function TodoFilter({
    currentFilter,
    onFilterChange,
    counts,
}: TodoFilterProps) {
    const filters: { value: FilterType; label: string }[] = [
        { value: 'all', label: 'All' },
        { value: 'active', label: 'Active' },
        { value: 'completed', label: 'Completed' },
    ];

    return (
        <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
            {filters.map((filter) => {
                const isActive = currentFilter === filter.value;
                const count = counts[filter.value];

                return (
                    <button
                        key={filter.value}
                        onClick={() => onFilterChange(filter.value)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                        aria-pressed={isActive}
                    >
                        {filter.label}
                        <span
                            className={`ml-2 ${isActive ? 'text-blue-600' : 'text-gray-400'
                                }`}
                        >
                            ({count})
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
