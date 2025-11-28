import React from 'react';
import { Spinner } from './Spinner';

export const Button = React.forwardRef(({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    isDisabled = false,
    isFullWidth = false,
    isIconOnly = false,
    leftIcon,
    rightIcon,
    className = '',
    type = 'button',
    onClick,
    title,
    ...props
}, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98]';

    const variants = {
        primary: 'bg-status-low text-white hover:bg-blue-600 focus-visible:ring-status-low shadow-sm hover:shadow-md',
        secondary: 'bg-surface dark:bg-dark-surface border border-border dark:border-dark-border text-text-primary dark:text-dark-text-primary hover:bg-border dark:hover:bg-dark-border focus-visible:ring-text-secondary shadow-sm hover:shadow-md',
        danger: 'bg-status-critical text-white hover:bg-red-600 focus-visible:ring-status-critical shadow-sm hover:shadow-md',
        success: 'bg-status-success text-white hover:bg-green-600 focus-visible:ring-status-success shadow-sm hover:shadow-md',
        ghost: 'bg-transparent text-text-secondary dark:text-dark-text-secondary hover:bg-surface dark:hover:bg-dark-surface hover:text-text-primary dark:hover:text-dark-text-primary',
        link: 'bg-transparent text-status-low hover:underline p-0 h-auto shadow-none'
    };

    const sizes = {
        xs: 'text-xs px-2 py-1 gap-1.5 rounded',
        sm: 'text-sm px-3 py-1.5 gap-2 rounded-md',
        md: 'text-sm px-4 py-2 gap-2 rounded-lg',
        lg: 'text-base px-5 py-2.5 gap-2.5 rounded-lg',
        xl: 'text-lg px-6 py-3 gap-3 rounded-xl'
    };

    const iconOnlySizes = {
        xs: 'p-1',
        sm: 'p-1.5',
        md: 'p-2',
        lg: 'p-2.5',
        xl: 'p-3'
    };

    const sizeStyles = isIconOnly ? `${sizes[size].split(' ')[0]} ${iconOnlySizes[size]}` : sizes[size];
    const widthStyles = isFullWidth ? 'w-full' : '';

    return (
        <button
            ref={ref}
            type={type}
            className={`
                ${baseStyles}
                ${variants[variant]}
                ${sizeStyles}
                ${widthStyles}
                ${className}
            `}
            disabled={isDisabled || isLoading}
            onClick={onClick}
            title={title}
            aria-busy={isLoading}
            {...props}
        >
            {isLoading && (
                <Spinner
                    size={size === 'xs' ? 'xs' : 'sm'}
                    variant={variant === 'secondary' || variant === 'ghost' ? 'primary' : 'white'}
                    className={children ? 'mr-2' : ''}
                />
            )}

            {!isLoading && leftIcon && (
                <span className={`inline-flex ${isIconOnly ? '' : ''}`}>
                    {leftIcon}
                </span>
            )}

            {children}

            {!isLoading && rightIcon && (
                <span className={`inline-flex ${isIconOnly ? '' : ''}`}>
                    {rightIcon}
                </span>
            )}
        </button>
    );
});

Button.displayName = 'Button';
