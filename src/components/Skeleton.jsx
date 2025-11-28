export const Skeleton = ({
    variant = 'text', // text, circular, rectangular
    width,
    height,
    className = '',
    animate = true
}) => {
    const baseClasses = `bg-border/50 dark:bg-dark-border/50 ${animate ? 'animate-pulse' : ''}`;

    const variants = {
        text: 'rounded-md',
        circular: 'rounded-full',
        rectangular: 'rounded-lg'
    };

    const style = {
        width: width,
        height: height
    };

    // Default heights for text variant if not specified
    if (variant === 'text' && !height) {
        style.height = '1em';
    }

    return (
        <div
            className={`${baseClasses} ${variants[variant]} ${className}`}
            style={style}
            aria-hidden="true"
        />
    );
};
