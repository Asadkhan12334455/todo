/**
 * TodoList Component
 * Displays list of todos with loading and empty states
 */

'use client';

import React from 'react';
import { TodoItem } from './TodoItem';
import type { Todo, FilterType } from '@/types';

interface TodoListProps {
    todos: Todo[];
    isLoading: boolean;
    filter: FilterType;
    editingId: string | null;
    editingText: string;
    onToggle: (id: string) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
    onUpdate: (id: string, text: string) => Promise<void>;
    onStartEdit: (todo: Todo) => void;
    onCancelEdit: () => void;
    onEditTextChange: (text: string) => void;
}

export function TodoList({
    todos,
    isLoading,
    filter,
    editingId,
    editingText,
    onToggle,
    onDelete,
    onUpdate,
    onStartEdit,
    onCancelEdit,
    onEditTextChange,
}: TodoListProps) {
    if (isLoading) {
        return (
            <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="h-16 bg-gray-100 rounded-lg animate-pulse"
                    />
                ))}
            </div>
        );
    }

    if (todos.length === 0) {
        const emptyMessages = {
            all: 'No todos yet. Add one above! 📝',
            active: 'No active todos. Great job! 🎉',
            completed: 'No completed todos yet. Get started! 💪',
        };

        return (
            <div className="text-center py-12">
                <p className="text-lg text-gray-500">{emptyMessages[filter]}</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    isEditing={editingId === todo.id}
                    editingText={editingText}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                    onStartEdit={onStartEdit}
                    onCancelEdit={onCancelEdit}
                    onEditTextChange={onEditTextChange}
                />
            ))}
        </div>
    );
}
