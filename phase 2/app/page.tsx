/**
 * Main Application Page
 * Integrates all components and hooks to create the complete Todo application
 */

'use client';

import React from 'react';
import { useTodos } from '@/lib/hooks/useTodos';
import { useFilter } from '@/lib/hooks/useFilter';
import { useEditTodo } from '@/lib/hooks/useEditTodo';
import { TodoInput } from '@/components/TodoInput';
import { TodoFilter } from '@/components/TodoFilter';
import { TodoList } from '@/components/TodoList';

export default function Home() {
    // State management hooks
    const {
        todos,
        isLoading,
        error,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleTodo,
        clearError,
    } = useTodos();

    const { filter, setFilter, filteredTodos, counts } = useFilter(todos);

    const {
        editingId,
        editingText,
        setEditingText,
        startEditing,
        cancelEditing,
    } = useEditTodo();

    // Handler for updating todo text
    async function handleUpdateTodoText(id: string, text: string) {
        await updateTodo(id, { text });
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <header className="text-center mb-8">
                    <h1 className="text-5xl font-bold text-gray-900 mb-2">
                        Todo App
                    </h1>
                    <p className="text-lg text-gray-600">
                        Production-grade task management with spec-driven development
                    </p>
                </header>

                {/* Main Content */}
                <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">
                    {/* Error Display */}
                    {error && (
                        <div
                            className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between"
                            role="alert"
                        >
                            <p className="text-red-800">{error}</p>
                            <button
                                onClick={clearError}
                                className="text-red-600 hover:text-red-800 font-medium"
                            >
                                Dismiss
                            </button>
                        </div>
                    )}

                    {/* Todo Input */}
                    <TodoInput onSubmit={(text) => createTodo({ text })} />

                    {/* Filter */}
                    <TodoFilter
                        currentFilter={filter}
                        onFilterChange={setFilter}
                        counts={counts}
                    />

                    {/* Todo List */}
                    <TodoList
                        todos={filteredTodos}
                        isLoading={isLoading}
                        filter={filter}
                        editingId={editingId}
                        editingText={editingText}
                        onToggle={toggleTodo}
                        onDelete={deleteTodo}
                        onUpdate={handleUpdateTodoText}
                        onStartEdit={startEditing}
                        onCancelEdit={cancelEditing}
                        onEditTextChange={setEditingText}
                    />

                    {/* Footer Stats */}
                    {!isLoading && todos.length > 0 && (
                        <div className="pt-4 border-t border-gray-200">
                            <p className="text-sm text-gray-500 text-center">
                                {counts.active} {counts.active === 1 ? 'task' : 'tasks'}{' '}
                                remaining • {counts.completed} completed
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="mt-8 text-center text-sm text-gray-600">
                    <p>
                        Built with Next.js, TypeScript, Tailwind CSS, and Zod
                    </p>
                    <p className="mt-1">
                        Following spec-driven development methodology
                    </p>
                </footer>
            </div>
        </div>
    );
}
