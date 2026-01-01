/**
 * useFilter Hook
 * Manages filter state and provides filtered todos with counts
 */

'use client';

import { useState, useMemo, useCallback } from 'react';
import type { Todo, FilterType } from '@/types';

export function useFilter(todos: Todo[]) {
    const [filter, setFilter] = useState<FilterType>('all');

    /**
     * Filter todos based on current filter
     */
    const filteredTodos = useMemo(() => {
        switch (filter) {
            case 'active':
                return todos.filter((t) => !t.completed);
            case 'completed':
                return todos.filter((t) => t.completed);
            default:
                return todos;
        }
    }, [todos, filter]);

    /**
     * Calculate counts for each filter
     */
    const counts = useMemo(
        () => ({
            all: todos.length,
            active: todos.filter((t) => !t.completed).length,
            completed: todos.filter((t) => t.completed).length,
        }),
        [todos]
    );

    /**
     * Change filter
     */
    const changeFilter = useCallback((newFilter: FilterType) => {
        setFilter(newFilter);
    }, []);

    return {
        filter,
        setFilter: changeFilter,
        filteredTodos,
        counts,
    };
}
