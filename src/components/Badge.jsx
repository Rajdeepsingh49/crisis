import React from 'react';
import { X } from 'lucide-react';

export const Badge = ({
    children,
    type = 'priority', // priority, status, neutral, outline, dot
    value,
    variant = 'subtle', // subtle, solid, outline
    size = 'md', // sm, md, lg
    icon,
    onRemove,
    className = '',
    isDot = false,
    ...props
}) => {
    // Helper to determine color based on value/type
    const getColorClasses = () => {
        if (type === 'priority') {
            switch (value?.toLowerCase()) {
                case 'critical': return 'text-status-critical bg-status-critical/10 border-status-critical/20';
                case 'high': return 'text-status-high bg-status-high/10 border-status-high/20';
                case 'medium': return 'text-status-medium bg-status-medium/10 border-status-medium/20';
                case 'low': return 'text-status-low bg-status-low/10 border-status-low/20';
                default: return 'text-text-secondary bg-surface border-border';
            }
        }
        if (type === 'status') {
            switch (value?.toLowerCase()) {
                case 'active': return 'text-status-success bg-status-success/10 border-status-success/20';
                case 'pending': return 'text-status-medium bg-status-medium/10 border-status-medium/20';
                case 'resolved': return 'text-status-low bg-status-low/10 border-status-low/20';
                case 'archived': return 'text-text-tertiary bg-surface border-border';
                default: return 'text-text-secondary bg-surface border-border';
            }
        }
        // Default/Neutral
        return 'text-text-secondary bg-surface dark:bg-dark-surface border-border dark:border-dark-border';
    };

    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-full border transition-colors';

    const sizeClasses = {
        sm: 'text-[10px] px-1.5 py-0.5 gap-1',
        md: 'text-xs px-2.5 py-0.5 gap-1.5',
        lg: 'text-sm px-3 py-1 gap-2'
    };

    const colorClasses = getColorClasses();

    // Dot variant styles
    if (isDot) {
        return (
            <span className={`flex items-center gap-2 ${className}`} {...props}>
                <span className={`w-2 h-2 rounded-full ${colorClasses.split(' ')[0].replace('text-', 'bg-')}`} />
                <span className="text-sm text-text-secondary dark:text-dark-text-secondary">
                    {children || value}
                </span>
            </span>
        );
    }

    return (
        <span
            className={`
                ${baseClasses}
                ${sizeClasses[size]}
                ${colorClasses}
                ${className}
            `}
            {...props}
        >
            {icon && <span className="opacity-70">{icon}</span>}

            {children || value}

            {onRemove && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onRemove();
                    }}
                    className="ml-1 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-current"
                    aria-label="Remove badge"
                >
                    <X size={12} />
                </button>
            )}
        </span>
    );
};
