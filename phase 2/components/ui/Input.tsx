/**
 * Input Component
 * Reusable text input with error state
 */

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: boolean;
    fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ error = false, fullWidth = false, className = '', ...props }, ref) => {
        const baseStyles =
            'px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 transition-colors';

        const errorStyles = error
            ? 'border-red-500 focus:ring-red-500'
            : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500';

        const widthStyles = fullWidth ? 'w-full' : '';

        return (
            <input
                ref={ref}
                className={`${baseStyles} ${errorStyles} ${widthStyles} ${className}`}
                {...props}
            />
        );
    }
);

Input.displayName = 'Input';
