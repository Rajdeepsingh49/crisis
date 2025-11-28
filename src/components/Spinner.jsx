import { Loader2 } from 'lucide-react';

export const Spinner = ({
    size = 'md',
    variant = 'primary',
    className = ''
}) => {
    const sizes = {
        xs: 12,
        sm: 16,
        md: 24,
        lg: 32,
        xl: 48
    };

    const variants = {
        primary: 'text-status-low',
        secondary: 'text-text-secondary dark:text-dark-text-secondary',
        white: 'text-white',
        critical: 'text-status-critical',
        success: 'text-status-success',
        warning: 'text-status-medium'
    };

    const iconSize = sizes[size] || sizes.md;
    const colorClass = variants[variant] || variants.primary;

    return (
        <Loader2
            size={iconSize}
            className={`animate-spin ${colorClass} ${className}`}
            aria-label="Loading"
        />
    );
};
