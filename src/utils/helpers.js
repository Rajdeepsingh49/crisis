import { format, formatDistanceToNow } from 'date-fns';

// Format numbers with K, M suffixes
export const formatNumber = (num) => {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
};

// Format date to readable string
export const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMM dd, yyyy');
};

// Format date to relative time
export const formatRelativeTime = (dateString) => {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
};

// Format percentage
export const formatPercent = (value) => {
    return `${(value * 100).toFixed(0)}%`;
};

// Format trend velocity
export const formatTrend = (velocity) => {
    const sign = velocity >= 0 ? '+' : '';
    return `${sign}${velocity}%`;
};

// Export data to CSV
export const exportToCSV = (data, filename) => {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row =>
            headers.map(header => {
                const value = row[header];
                // Escape commas and quotes
                if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                    return `"${value.replace(/"/g, '""')}"`;
                }
                return value;
            }).join(',')
        )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// Filter array by search query
export const searchFilter = (items, query, fields) => {
    if (!query) return items;
    const lowerQuery = query.toLowerCase();
    return items.filter(item =>
        fields.some(field => {
            const value = item[field];
            if (Array.isArray(value)) {
                return value.some(v => v.toLowerCase().includes(lowerQuery));
            }
            return value?.toString().toLowerCase().includes(lowerQuery);
        })
    );
};

// Get priority color
export const getPriorityColor = (priority) => {
    const colors = {
        Critical: 'text-status-critical bg-status-critical/10 border-status-critical',
        High: 'text-status-high bg-status-high/10 border-status-high',
        Medium: 'text-status-medium bg-status-medium/10 border-status-medium',
        Low: 'text-status-low bg-status-low/10 border-status-low',
        Monitoring: 'text-status-monitoring bg-status-monitoring/10 border-status-monitoring'
    };
    return colors[priority] || colors.Low;
};

// Get status color
export const getStatusColor = (status) => {
    const colors = {
        Active: 'text-status-critical bg-status-critical/10',
        Monitoring: 'text-status-medium bg-status-medium/10',
        Resolved: 'text-status-success bg-status-success/10'
    };
    return colors[status] || colors.Monitoring;
};

// Calculate confidence level text
export const getConfidenceLevel = (confidence) => {
    if (confidence >= 0.9) return 'Very High';
    if (confidence >= 0.8) return 'High';
    if (confidence >= 0.7) return 'Medium';
    return 'Low';
};
