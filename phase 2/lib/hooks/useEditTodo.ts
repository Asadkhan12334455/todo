/**
 * useEditTodo Hook
 * Manages inline editing state for todos
 */

'use client';

import { useState, useCallback } from 'react';
import type { Todo } from '@/types';

export function useEditTodo() {
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingText, setEditingText] = useState('');

    /**
     * Start editing a todo
     */
    const startEditing = useCallback((todo: Todo) => {
        setEditingId(todo.id);
        setEditingText(todo.text);
    }, []);

    /**
     * Cancel editing
     */
    const cancelEditing = useCallback(() => {
        setEditingId(null);
        setEditingText('');
    }, []);

    /**
     * Update editing text
     */
    const updateEditingText = useCallback((text: string) => {
        setEditingText(text);
    }, []);

    /**
     * Check if a todo is being edited
     */
    const isEditing = useCallback(
        (id: string) => {
            return editingId === id;
        },
        [editingId]
    );

    return {
        editingId,
        editingText,
        setEditingText: updateEditingText,
        startEditing,
        cancelEditing,
        isEditing,
    };
}
