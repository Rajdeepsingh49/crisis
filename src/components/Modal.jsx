import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Button } from './Button';
import { Spinner } from './Spinner';

export const Modal = ({
    isOpen,
    onClose,
    title,
    children,
    footer,
    size = 'md', // sm, md, lg, xl, full
    closeOnOverlayClick = true,
    closeOnEsc = true,
    isLoading = false,
    showCloseButton = true,
    className = ''
}) => {
    const modalRef = useRef(null);
    const previousActiveElement = useRef(null);

    // Size classes
    const sizeClasses = {
        sm: 'max-w-sm',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
        full: 'max-w-full m-4 h-[calc(100vh-2rem)]'
    };

    // Handle ESC key
    useEffect(() => {
        const handleEsc = (e) => {
            if (isOpen && closeOnEsc && e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEsc);
            // Lock body scroll
            document.body.style.overflow = 'hidden';
            // Save active element
            previousActiveElement.current = document.activeElement;
            // Focus modal
            // setTimeout(() => modalRef.current?.focus(), 50);
        }

        return () => {
            document.removeEventListener('keydown', handleEsc);
            // Restore body scroll
            document.body.style.overflow = 'unset';
            // Restore focus
            // if (previousActiveElement.current) {
            //     previousActiveElement.current.focus();
            // }
        };
    }, [isOpen, closeOnEsc, onClose]);

    if (!isOpen) return null;

    const modalContent = (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? "modal-title" : undefined}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity"
                onClick={closeOnOverlayClick ? onClose : undefined}
                aria-hidden="true"
            />

            {/* Modal Container */}
            <div
                ref={modalRef}
                className={`
                    relative w-full bg-background dark:bg-dark-surface 
                    border border-border dark:border-dark-border 
                    rounded-xl shadow-2xl overflow-hidden 
                    flex flex-col max-h-[90vh]
                    animate-slide-up
                    ${sizeClasses[size]}
                    ${className}
                `}
                tabIndex="-1"
            >
                {/* Header */}
                {(title || showCloseButton) && (
                    <div className="flex items-center justify-between p-5 border-b border-border dark:border-dark-border shrink-0">
                        {title && (
                            <h3 id="modal-title" className="text-lg font-semibold tracking-tight">
                                {title}
                            </h3>
                        )}
                        {showCloseButton && (
                            <button
                                onClick={onClose}
                                className="p-2 ml-auto hover:bg-surface dark:hover:bg-dark-background rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>
                        )}
                    </div>
                )}

                {/* Content */}
                <div className="p-5 overflow-y-auto custom-scrollbar flex-1 relative">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <Spinner size="lg" />
                        </div>
                    ) : (
                        children
                    )}
                </div>

                {/* Footer */}
                {footer && (
                    <div className="p-5 border-t border-border dark:border-dark-border bg-surface/50 dark:bg-dark-background/50 shrink-0 flex items-center justify-end gap-3">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );

    // Use portal if available, otherwise render inline (for simplicity in this env)
    return typeof document !== 'undefined'
        ? createPortal(modalContent, document.body)
        : modalContent;
};
