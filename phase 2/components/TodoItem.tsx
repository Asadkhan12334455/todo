/**
 * TodoItem Component
 * Individual todo item with edit, delete, and toggle functionality
 */

'use client';

import React, { useState, KeyboardEvent } from 'react';
import { Checkbox } from './ui/Checkbox';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import type { Todo } from '@/types';

interface TodoItemProps {
    todo: Todo;
    isEditing: boolean;
    editingText: string;
    onToggle: (id: string) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
    onUpdate: (id: string, text: string) => Promise<void>;
    onStartEdit: (todo: Todo) => void;
    onCancelEdit: () => void;
    onEditTextChange: (text: string) => void;
}

export function TodoItem({
    todo,
    isEditing,
    editingText,
    onToggle,
    onDelete,
    onUpdate,
    onStartEdit,
    onCancelEdit,
    onEditTextChange,
}: TodoItemProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    async function handleToggle() {
        try {
            await onToggle(todo.id);
        } catch (err) {
            // Error handled by hook
        }
    }

    async function handleDelete() {
        setIsDeleting(true);
        try {
            await onDelete(todo.id);
        } catch (err) {
            setIsDeleting(false);
        }
    }

    async function handleSaveEdit() {
        const trimmedText = editingText.trim();

        if (!trimmedText) {
            return;
        }

        if (trimmedText === todo.text) {
            onCancelEdit();
            return;
        }

        setIsUpdating(true);
        try {
            await onUpdate(todo.id, trimmedText);
            onCancelEdit();
        } catch (err) {
            // Error handled by hook
        } finally {
            setIsUpdating(false);
        }
    }

    function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Enter') {
            handleSaveEdit();
        } else if (e.key === 'Escape') {
            onCancelEdit();
        }
    }

    return (
        <div
            className={`flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg shadow-sm transition-opacity ${isDeleting ? 'opacity-50' : 'opacity-100'
                }`}
        >
            <Checkbox
                checked={todo.completed}
                onChange={handleToggle}
                id={`todo-${todo.id}`}
                disabled={isEditing || isDeleting}
            />

            <div className="flex-1 min-w-0">
                {isEditing ? (
                    <Input
                        type="text"
                        value={editingText}
                        onChange={(e) => onEditTextChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={handleSaveEdit}
                        disabled={isUpdating}
                        fullWidth
                        autoFocus
                        maxLength={500}
                    />
                ) : (
                    <p
                        className={`text-base ${todo.completed
                                ? 'line-through text-gray-400'
                                : 'text-gray-900'
                            }`}
                    >
                        {todo.text}
                    </p>
                )}
            </div>

            <div className="flex items-center gap-2">
                {isEditing ? (
                    <>
                        <Button
                            size="sm"
                            onClick={handleSaveEdit}
                            disabled={isUpdating || !editingText.trim()}
                        >
                            {isUpdating ? 'Saving...' : 'Save'}
                        </Button>
                        <Button
                            size="sm"
                            variant="secondary"
                            onClick={onCancelEdit}
                            disabled={isUpdating}
                        >
                            Cancel
                        </Button>
                    </>
                ) : (
                    <>
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => onStartEdit(todo)}
                            disabled={isDeleting}
                            aria-label="Edit todo"
                        >
                            ✏️
                        </Button>
                        <Button
                            size="sm"
                            variant="danger"
                            onClick={handleDelete}
                            disabled={isDeleting}
                            aria-label="Delete todo"
                        >
                            {isDeleting ? '...' : '🗑️'}
                        </Button>
                    </>
                )}
            </div>
        </div>
    );
}
