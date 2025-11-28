/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Light mode colors
                background: '#ffffff',
                surface: '#f8f9fa',
                border: '#e5e7eb',
                text: {
                    primary: '#111827',
                    secondary: '#6b7280',
                    tertiary: '#9ca3af'
                },
                // Dark mode colors
                dark: {
                    background: '#0f1419',
                    surface: '#1a1f2e',
                    border: '#2d3748',
                    text: {
                        primary: '#f9fafb',
                        secondary: '#d1d5db',
                        tertiary: '#9ca3af'
                    }
                },
                // Status colors
                status: {
                    critical: '#ef4444',
                    high: '#f97316',
                    medium: '#eab308',
                    low: '#3b82f6',
                    monitoring: '#8b5cf6',
                    success: '#10b981'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            },
            spacing: {
                // 8px grid system
                '0.5': '4px',
                '1': '8px',
                '1.5': '12px',
                '2': '16px',
                '2.5': '20px',
                '3': '24px',
                '4': '32px',
                '5': '40px',
                '6': '48px',
                '8': '64px',
                '10': '80px',
                '12': '96px',
            },
            borderRadius: {
                'sm': '4px',
                'DEFAULT': '8px',
                'md': '12px',
                'lg': '16px',
                'xl': '24px',
            },
            boxShadow: {
                'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
                'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
                'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
                'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
            },
            transitionDuration: {
                'DEFAULT': '200ms',
            },
            transitionTimingFunction: {
                'DEFAULT': 'cubic-bezier(0.4, 0, 0.2, 1)',
            },
        },
    },
    plugins: [],
}
