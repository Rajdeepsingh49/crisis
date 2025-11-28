// Chart.js default configuration
export const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
            position: 'bottom',
            labels: {
                usePointStyle: true,
                padding: 16,
                font: {
                    family: 'Inter',
                    size: 12
                }
            }
        },
        tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            cornerRadius: 8,
            titleFont: {
                family: 'Inter',
                size: 14,
                weight: '600'
            },
            bodyFont: {
                family: 'Inter',
                size: 13
            }
        }
    }
};

// Time series chart config
export const timeSeriesConfig = (isDark) => ({
    ...chartDefaults,
    scales: {
        x: {
            grid: {
                display: false
            },
            ticks: {
                color: isDark ? '#d1d5db' : '#6b7280',
                font: {
                    family: 'Inter',
                    size: 11
                }
            }
        },
        y: {
            grid: {
                color: isDark ? '#2d3748' : '#e5e7eb'
            },
            ticks: {
                color: isDark ? '#d1d5db' : '#6b7280',
                font: {
                    family: 'Inter',
                    size: 11
                }
            }
        }
    }
});

// Donut chart config
export const donutConfig = (isDark) => ({
    ...chartDefaults,
    cutout: '70%',
    plugins: {
        ...chartDefaults.plugins,
        legend: {
            ...chartDefaults.plugins.legend,
            position: 'right'
        }
    }
});

// Sparkline config (minimal)
export const sparklineConfig = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false
        },
        tooltip: {
            enabled: false
        }
    },
    scales: {
        x: {
            display: false
        },
        y: {
            display: false
        }
    },
    elements: {
        point: {
            radius: 0
        },
        line: {
            borderWidth: 2,
            tension: 0.4
        }
    }
};
