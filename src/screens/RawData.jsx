import { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { formatDate, formatPercent, searchFilter, exportToCSV } from '../utils/helpers';
import { Search, Download, ChevronDown, ChevronUp } from 'lucide-react';
import { Spinner } from '../components/Spinner';

const RawData = () => {
    const { claims = [], categories = [], statuses = [], loading, error } = useData();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [sortField, setSortField] = useState('timestamp');
    const [sortOrder, setSortOrder] = useState('desc');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [expandedRows, setExpandedRows] = useState(new Set());

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 bg-status-critical/10 text-status-critical rounded-lg border border-status-critical/20">
                Error loading data: {error}
            </div>
        );
    }

    // Filter and sort claims
    const processedClaims = useMemo(() => {
        let filtered = claims;

        if (searchQuery) {
            filtered = searchFilter(filtered, searchQuery, ['claimText', 'location', 'source']);
        }

        if (selectedCategory) {
            filtered = filtered.filter(c => c.category === selectedCategory);
        }

        if (selectedStatus) {
            filtered = filtered.filter(c => c.status === selectedStatus);
        }

        // Sort
        filtered = [...filtered].sort((a, b) => {
            let aVal = a[sortField];
            let bVal = b[sortField];

            if (sortField === 'timestamp') {
                aVal = new Date(aVal);
                bVal = new Date(bVal);
            }

            if (sortOrder === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        return filtered;
    }, [claims, searchQuery, selectedCategory, selectedStatus, sortField, sortOrder]);

    // Pagination
    const totalPages = Math.ceil(processedClaims.length / pageSize);
    const paginatedClaims = processedClaims.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    const handleSort = (field) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('desc');
        }
    };

    const toggleRow = (id) => {
        const newExpanded = new Set(expandedRows);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedRows(newExpanded);
    };

    const handleExport = () => {
        const exportData = processedClaims.map(c => ({
            Timestamp: formatDate(c.timestamp),
            Claim: c.claimText,
            Status: c.status,
            Confidence: formatPercent(c.confidence),
            Location: c.location,
            Category: c.category,
            Source: c.source,
            'Verified By': c.verifiedBy
        }));
        exportToCSV(exportData, 'raw-data-export.csv');
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold mb-1">Raw Data</h1>
                    <p className="text-text-secondary dark:text-dark-text-secondary">
                        Individual claim-level data ({processedClaims.length.toLocaleString()} records)
                    </p>
                </div>
                <Button variant="secondary" onClick={handleExport}>
                    <Download size={16} className="mr-1" />
                    Export CSV
                </Button>
            </div>

            {/* Filters */}
            <Card className="p-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Search */}
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary dark:text-dark-text-tertiary" />
                        <input
                            type="text"
                            placeholder="Search claims..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input pl-10"
                        />
                    </div>

                    {/* Category Filter */}
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="input"
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>

                    {/* Status Filter */}
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="input"
                    >
                        <option value="">All Statuses</option>
                        {statuses.map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </div>
            </Card>

            {/* Data Table */}
            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-surface dark:bg-dark-background border-b border-border dark:border-dark-border">
                            <tr>
                                <th className="px-3 py-2 text-left text-xs font-semibold">
                                    <button
                                        onClick={() => handleSort('timestamp')}
                                        className="flex items-center gap-1 hover:text-status-low"
                                    >
                                        Timestamp
                                        {sortField === 'timestamp' && (
                                            sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                                        )}
                                    </button>
                                </th>
                                <th className="px-3 py-2 text-left text-xs font-semibold">Claim</th>
                                <th className="px-3 py-2 text-left text-xs font-semibold">
                                    <button
                                        onClick={() => handleSort('status')}
                                        className="flex items-center gap-1 hover:text-status-low"
                                    >
                                        Status
                                        {sortField === 'status' && (
                                            sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                                        )}
                                    </button>
                                </th>
                                <th className="px-3 py-2 text-left text-xs font-semibold">
                                    <button
                                        onClick={() => handleSort('confidence')}
                                        className="flex items-center gap-1 hover:text-status-low"
                                    >
                                        Confidence
                                        {sortField === 'confidence' && (
                                            sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                                        )}
                                    </button>
                                </th>
                                <th className="px-3 py-2 text-left text-xs font-semibold">
                                    <button
                                        onClick={() => handleSort('location')}
                                        className="flex items-center gap-1 hover:text-status-low"
                                    >
                                        Location
                                        {sortField === 'location' && (
                                            sortOrder === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                                        )}
                                    </button>
                                </th>
                                <th className="px-3 py-2 text-left text-xs font-semibold">Category</th>
                                <th className="px-3 py-2 text-left text-xs font-semibold"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedClaims.map((claim) => (
                                <>
                                    <tr
                                        key={claim.id}
                                        className="border-b border-border dark:border-dark-border hover:bg-surface dark:hover:bg-dark-background transition-colors"
                                    >
                                        <td className="px-3 py-2 text-sm whitespace-nowrap">
                                            {formatDate(claim.timestamp)}
                                        </td>
                                        <td className="px-3 py-2 text-sm max-w-md truncate">
                                            {claim.claimText}
                                        </td>
                                        <td className="px-3 py-2">
                                            <Badge type="status" value={claim.status} />
                                        </td>
                                        <td className="px-3 py-2 text-sm">
                                            {formatPercent(claim.confidence)}
                                        </td>
                                        <td className="px-3 py-2 text-sm">
                                            {claim.location}
                                        </td>
                                        <td className="px-3 py-2 text-sm">
                                            {claim.category}
                                        </td>
                                        <td className="px-3 py-2">
                                            <button
                                                onClick={() => toggleRow(claim.id)}
                                                className="p-1 hover:bg-border dark:hover:bg-dark-border rounded transition-colors"
                                            >
                                                {expandedRows.has(claim.id) ? (
                                                    <ChevronUp size={16} />
                                                ) : (
                                                    <ChevronDown size={16} />
                                                )}
                                            </button>
                                        </td>
                                    </tr>
                                    {expandedRows.has(claim.id) && (
                                        <tr className="bg-surface dark:bg-dark-background border-b border-border dark:border-dark-border">
                                            <td colSpan="7" className="px-3 py-3">
                                                <div className="space-y-2 text-sm">
                                                    <div>
                                                        <span className="font-semibold">Full Claim: </span>
                                                        <span className="text-text-secondary dark:text-dark-text-secondary">
                                                            {claim.claimText}
                                                        </span>
                                                    </div>
                                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                                        <div>
                                                            <span className="font-semibold">Source: </span>
                                                            <span className="text-text-secondary dark:text-dark-text-secondary">
                                                                {claim.source}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="font-semibold">Verified By: </span>
                                                            <span className="text-text-secondary dark:text-dark-text-secondary">
                                                                {claim.verifiedBy}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="font-semibold">Topic ID: </span>
                                                            <span className="text-text-secondary dark:text-dark-text-secondary">
                                                                {claim.topicId}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <span className="font-semibold">Search Count: </span>
                                                            <span className="text-text-secondary dark:text-dark-text-secondary">
                                                                {claim.searchCount.toLocaleString()}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between p-3 border-t border-border dark:border-dark-border">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-text-secondary dark:text-dark-text-secondary">
                            Rows per page:
                        </span>
                        <select
                            value={pageSize}
                            onChange={(e) => {
                                setPageSize(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="input py-1 text-sm"
                        >
                            <option value="50">50</option>
                            <option value="100">100</option>
                            <option value="500">500</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-sm text-text-secondary dark:text-dark-text-secondary">
                            Page {currentPage} of {totalPages}
                        </span>
                        <div className="flex gap-1">
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setCurrentPage(1)}
                                disabled={currentPage === 1}
                            >
                                First
                            </Button>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setCurrentPage(currentPage - 1)}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </Button>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setCurrentPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </Button>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setCurrentPage(totalPages)}
                                disabled={currentPage === totalPages}
                            >
                                Last
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default RawData;
