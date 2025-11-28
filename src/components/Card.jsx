import { Skeleton } from './Skeleton';

export const Card = ({
    children,
    className = '',
    elevated = false,
    hover = false,
    interactive = false,
    loading = false,
    elevation = 'sm', // flat, sm, md, lg, xl
    padding = 'normal', // none, compact, normal, spacious
    onClick,
    header,
    footer,
    ...props
}) => {
    const baseClasses = 'bg-background dark:bg-dark-surface border border-border dark:border-dark-border rounded-xl overflow-hidden transition-all duration-200';

    const elevationClasses = {
        flat: 'shadow-none',
        sm: 'shadow-sm',
        md: 'shadow-md',
        lg: 'shadow-lg',
        xl: 'shadow-xl'
    };

    const paddingClasses = {
        none: 'p-0',
        compact: 'p-3',
        normal: 'p-5',
        spacious: 'p-6 md:p-8'
    };

    const hoverClasses = (hover || interactive) ? 'hover:shadow-md hover:-translate-y-0.5 hover:border-text-tertiary dark:hover:border-dark-text-secondary cursor-pointer' : '';

    // Determine effective elevation
    const effectiveElevation = elevated ? 'md' : elevation;

    if (loading) {
        return (
            <div className={`${baseClasses} ${elevationClasses[effectiveElevation]} ${paddingClasses[padding]} ${className}`}>
                <div className="space-y-4">
                    <Skeleton variant="text" width="60%" height="1.5rem" />
                    <div className="space-y-2">
                        <Skeleton variant="text" width="100%" />
                        <Skeleton variant="text" width="100%" />
                        <Skeleton variant="text" width="80%" />
                    </div>
                </div>
            </div>
        );
    }

    const Component = interactive || onClick ? 'button' : 'div';

    return (
        <Component
            className={`
                ${baseClasses}
                ${elevationClasses[effectiveElevation]}
                ${hoverClasses}
                text-left w-full
                ${className}
            `}
            onClick={onClick}
            {...props}
        >
            {header && (
                <div className="px-5 py-4 border-b border-border dark:border-dark-border bg-surface/30 dark:bg-dark-background/30">
                    {header}
                </div>
            )}

            <div className={paddingClasses[padding]}>
                {children}
            </div>

            {footer && (
                <div className="px-5 py-4 border-t border-border dark:border-dark-border bg-surface/30 dark:bg-dark-background/30">
                    {footer}
                </div>
            )}
        </Component>
    );
};
