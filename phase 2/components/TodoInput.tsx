/**
 * TodoInput Component
 * Input field for creating new todos
 */

'use client';

import React, { useState, FormEvent } from 'react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface TodoInputProps {
    onSubmit: (text: string) => Promise<void>;
}

export function TodoInput({ onSubmit }: TodoInputProps) {
    const [text, setText] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        const trimmedText = text.trim();

        // Validate
        if (!trimmedText) {
            setError('Todo text cannot be empty');
            return;
        }

        if (trimmedText.length > 500) {
            setError('Todo text must be less than 500 characters');
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            await onSubmit(trimmedText);
            setText('');
        } catch (err) {
            setError('Failed to create todo. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="w-full">
            <div className="flex gap-2">
                <Input
                    type="text"
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                        setError(null);
                    }}
                    placeholder="What needs to be done?"
                    error={!!error}
                    fullWidth
                    disabled={isSubmitting}
                    maxLength={500}
                    autoFocus
                />
                <Button type="submit" disabled={isSubmitting || !text.trim()}>
                    {isSubmitting ? 'Adding...' : 'Add'}
                </Button>
            </div>
            {error && (
                <p className="mt-2 text-sm text-red-600" role="alert">
                    {error}
                </p>
            )}
        </form>
    );
}
