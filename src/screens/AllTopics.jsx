import { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { formatNumber, formatTrend, searchFilter, exportToCSV } from '../utils/helpers';
import { Search, Filter, Download, ChevronDown, ChevronUp, TrendingUp, TrendingDown } from 'lucide-react';
import { Spinner } from '../components/Spinner';

const AllTopics = () => {
    const { topics = [], indianStates = [], categories = [], statuses = [], priorities = [], loading, error } = useData();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedState, setSelectedState] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [expandedSections, setExpandedSections] = useState({
        Critical: true,
        High: true,
        Medium: false,
        Low: false,
        Monitoring: false
    });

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

    // Filter topics
    const filteredTopics = useMemo(() => {
        let filtered = topics;

        if (searchQuery) {
            filtered = searchFilter(filtered, searchQuery, ['title', 'description', 'affectedStates']);
        }

        if (selectedState) {
            filtered = filtered.filter(t => t.affectedStates.includes(selectedState));
        }

        if (selectedCategory) {
            filtered = filtered.filter(t => t.category === selectedCategory);
        }

        if (selectedStatus) {
            filtered = filtered.filter(t => t.status === selectedStatus);
        }

        return filtered;
    }, [topics, searchQuery, selectedState, selectedCategory, selectedStatus]);

    // Group by priority
    const groupedTopics = useMemo(() => {
        const groups = {
            Critical: [],
            High: [],
            Medium: [],
            Low: [],
            Monitoring: []
        };

        filteredTopics.forEach(topic => {
            if (topic.status === 'Monitoring') {
                groups.Monitoring.push(topic);
            } else {
                groups[topic.priority].push(topic);
            }
        });

        return groups;
    }, [filteredTopics]);

    const toggleSection = (priority) => {
        setExpandedSections(prev => ({
            ...prev,
            [priority]: !prev[priority]
        }));
    };

    const handleExport = () => {
        const exportData = filteredTopics.map(t => ({
            Title: t.title,
            Priority: t.priority,
            Status: t.status,
            Category: t.category,
            'Search Count': t.searchCount,
            'Trend Velocity': t.trendVelocity + '%',
            'States Affected': t.affectedStates.length,
            'Confidence': (t.confidence * 100).toFixed(0) + '%'
        }));
        exportToCSV(exportData, 'topics-export.csv');
    };

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedState('');
        setSelectedCategory('');
        setSelectedStatus('');
    };

    return (
        <div className="space-y-6" >
            {/* Header */}
            < div className="flex items-start justify-between" >
                <div>
                    <h1 className="text-3xl font-bold mb-1">All Topics</h1>
                    <p className="text-text-secondary dark:text-dark-text-secondary">
                        Browse all misinformation topics ({filteredTopics.length} total)
                    </p>
                </div>
                <Button variant="secondary" onClick={handleExport}>
                    <Download size={16} className="mr-1" />
                    Export CSV
                </Button>
            </div >

            {/* Filters */}
            < Card className="p-3" >
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <Filter size={20} className="text-text-secondary dark:text-dark-text-secondary" />
                        <h3 className="font-semibold">Filters</h3>
                        {(searchQuery || selectedState || selectedCategory || selectedStatus) && (
                            <Button variant="secondary" size="sm" onClick={clearFilters}>
                                Clear All
                            </Button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        {/* Search */}
                        <div className="relative">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary dark:text-dark-text-tertiary" />
                            <input
                                type="text"
                                placeholder="Search topics..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="input pl-10"
                            />
                        </div>

                        {/* State Filter */}
                        <select
                            value={selectedState}
                            onChange={(e) => setSelectedState(e.target.value)}
                            className="input"
                        >
                            <option value="">All States</option>
                            {indianStates.map(state => (
                                <option key={state} value={state}>{state}</option>
                            ))}
                        </select>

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
                </div>
            </Card >

            {/* Grouped Topics */}
            < div className="space-y-3" >
                {
                    Object.entries(groupedTopics).map(([priority, topicList]) => {
                        if (topicList.length === 0) return null;

                        return (
                            <Card key={priority} className="overflow-hidden">
                                {/* Section Header */}
                                <button
                                    onClick={() => toggleSection(priority)}
                                    className="w-full p-3 flex items-center justify-between hover:bg-surface dark:hover:bg-dark-background transition-colors"
                                >
                                    <div className="flex items-center gap-2">
                                        <Badge type="priority" value={priority} />
                                        <span className="font-semibold">{priority}</span>
                                        <span className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                            ({topicList.length} topics)
                                        </span>
                                    </div>
                                    {expandedSections[priority] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </button>

                                {/* Topic List */}
                                {expandedSections[priority] && (
                                    <div className="border-t border-border dark:border-dark-border">
                                        {topicList.map((topic) => (
                                            <div
                                                key={topic.id}
                                                className="p-3 border-b border-border dark:border-dark-border last:border-b-0 hover:bg-surface dark:hover:bg-dark-background transition-colors"
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <h4 className="font-medium truncate">{topic.title}</h4>
                                                            <Badge type="status" value={topic.status} />
                                                        </div>
                                                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary mb-2">
                                                            {topic.category} • {topic.affectedStates.length} states affected
                                                        </p>
                                                    </div>

                                                    <div className="flex items-center gap-4 text-sm">
                                                        <div className="text-right">
                                                            <p className="text-xs text-text-tertiary dark:text-dark-text-tertiary">
                                                                Searches
                                                            </p>
                                                            <p className="font-semibold">{formatNumber(topic.searchCount)}</p>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-xs text-text-tertiary dark:text-dark-text-tertiary">
                                                                Trend
                                                            </p>
                                                            <div className="flex items-center gap-1">
                                                                {topic.trendVelocity >= 0 ? (
                                                                    <TrendingUp size={14} className="text-status-critical" />
                                                                ) : (
                                                                    <TrendingDown size={14} className="text-status-success" />
                                                                )}
                                                                <p className={`font-semibold ${topic.trendVelocity >= 0 ? 'text-status-critical' : 'text-status-success'}`}>
                                                                    {formatTrend(topic.trendVelocity)}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </Card>
                        );
                    })
                }
            </div >

            {
                filteredTopics.length === 0 && (
                    <Card className="p-8 text-center">
                        <p className="text-text-secondary dark:text-dark-text-secondary">
                            No topics found matching your filters.
                        </p>
                    </Card>
                )
            }
        </div >
    );
};

export default AllTopics;
