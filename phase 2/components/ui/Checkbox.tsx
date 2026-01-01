/**
 * Checkbox Component
 * Reusable checkbox with label
 */

import React from 'react';

interface CheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    id?: string;
    disabled?: boolean;
}

export function Checkbox({
    checked,
    onChange,
    label,
    id,
    disabled = false,
}: CheckboxProps) {
    return (
        <div className="flex items-center">
            <input
                type="checkbox"
                id={id}
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            />
            {label && (
                <label
                    htmlFor={id}
                    className="ml-2 text-sm text-gray-700 cursor-pointer select-none"
                >
                    {label}
                </label>
            )}
        </div>
    );
}
