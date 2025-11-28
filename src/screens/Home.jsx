import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { formatNumber, formatTrend, formatPercent, formatRelativeTime } from '../utils/helpers';
import { TrendingUp, TrendingDown, MapPin, Send, Share2, Eye, AlertTriangle } from 'lucide-react';

const Home = () => {
    const { topics, overviewStats, loading, error } = useData();
    const [selectedTopic, setSelectedTopic] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('');

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="h-20 bg-surface dark:bg-dark-surface rounded-xl animate-pulse" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-24 bg-surface dark:bg-dark-surface rounded-xl animate-pulse" />
                    ))}
                </div>
                <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-48 bg-surface dark:bg-dark-surface rounded-xl animate-pulse" />
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <AlertTriangle size={48} className="text-status-critical mb-4" />
                <h2 className="text-xl font-bold mb-2">Failed to load data</h2>
                <p className="text-text-secondary dark:text-dark-text-secondary mb-4">{error}</p>
                <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
        );
    }

    const top5Topics = topics?.slice(0, 5) || [];

    const handleAction = (topic, type) => {
        setSelectedTopic(topic);
        setModalType(type);
        setShowModal(true);
    };

    const handleConfirm = () => {
        // Simulate action
        alert(`${modalType} action confirmed for: ${selectedTopic.title}`);
        setShowModal(false);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold mb-1">Top 5 Trending</h1>
                <p className="text-text-secondary dark:text-dark-text-secondary">
                    Critical misinformation requiring immediate action
                </p>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <Card className="p-3">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-text-secondary dark:text-dark-text-secondary mb-0.5">
                                Total Verifications
                            </p>
                            <p className="text-2xl font-bold">{formatNumber(overviewStats.totalVerifications)}</p>
                        </div>
                        <div className="p-2 bg-status-low/10 rounded-lg">
                            <Eye className="text-status-low" size={24} />
                        </div>
                    </div>
                </Card>

                <Card className="p-3">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-text-secondary dark:text-dark-text-secondary mb-0.5">
                                False Claims
                            </p>
                            <p className="text-2xl font-bold">{formatNumber(overviewStats.falseClaims)}</p>
                        </div>
                        <div className="p-2 bg-status-critical/10 rounded-lg">
                            <AlertTriangle className="text-status-critical" size={24} />
                        </div>
                    </div>
                </Card>

                <Card className="p-3">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-text-secondary dark:text-dark-text-secondary mb-0.5">
                                Critical Topics
                            </p>
                            <p className="text-2xl font-bold">{overviewStats.criticalTopics}</p>
                        </div>
                        <div className="p-2 bg-status-high/10 rounded-lg">
                            <TrendingUp className="text-status-high" size={24} />
                        </div>
                    </div>
                </Card>

                <Card className="p-3">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-text-secondary dark:text-dark-text-secondary mb-0.5">
                                States Affected
                            </p>
                            <p className="text-2xl font-bold">{overviewStats.statesAffected}</p>
                        </div>
                        <div className="p-2 bg-status-monitoring/10 rounded-lg">
                            <MapPin className="text-status-monitoring" size={24} />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Top 5 Topics */}
            <div className="space-y-3">
                <h2 className="text-xl font-semibold">Priority Topics</h2>

                {top5Topics.map((topic, index) => (
                    <Card key={topic.id} className="p-4" hover>
                        <div className="space-y-3">
                            {/* Header */}
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-2xl font-bold text-text-tertiary dark:text-dark-text-tertiary">
                                            #{index + 1}
                                        </span>
                                        <Badge type="priority" value={topic.priority} />
                                        <Badge type="status" value={topic.status} />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-1">{topic.title}</h3>
                                    <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                        {topic.description}
                                    </p>
                                </div>
                            </div>

                            {/* Metrics */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <div>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-0.5">
                                        Search Count
                                    </p>
                                    <p className="text-lg font-semibold">{formatNumber(topic.searchCount)}</p>
                                </div>

                                <div>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-0.5">
                                        Trend Velocity
                                    </p>
                                    <div className="flex items-center gap-1">
                                        {topic.trendVelocity >= 0 ? (
                                            <TrendingUp size={16} className="text-status-critical" />
                                        ) : (
                                            <TrendingDown size={16} className="text-status-success" />
                                        )}
                                        <p className={`text-lg font-semibold ${topic.trendVelocity >= 0 ? 'text-status-critical' : 'text-status-success'}`}>
                                            {formatTrend(topic.trendVelocity)}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-0.5">
                                        Confidence
                                    </p>
                                    <p className="text-lg font-semibold">{formatPercent(topic.confidence)}</p>
                                </div>

                                <div>
                                    <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-0.5">
                                        States Affected
                                    </p>
                                    <p className="text-lg font-semibold">{topic.affectedStates.length}</p>
                                </div>
                            </div>

                            {/* Locations */}
                            <div>
                                <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-1">
                                    Top Locations:
                                </p>
                                <div className="flex flex-wrap gap-1">
                                    {topic.affectedStates.slice(0, 5).map((state) => (
                                        <span
                                            key={state}
                                            className="px-2 py-0.5 bg-surface dark:bg-dark-background rounded text-xs"
                                        >
                                            {state}
                                        </span>
                                    ))}
                                    {topic.affectedStates.length > 5 && (
                                        <span className="px-2 py-0.5 bg-surface dark:bg-dark-background rounded text-xs">
                                            +{topic.affectedStates.length - 5} more
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 pt-2 border-t border-border dark:border-dark-border">
                                <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={() => handleAction(topic, 'SMS Alert')}
                                >
                                    <Send size={16} className="mr-1" />
                                    Send SMS
                                </Button>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => handleAction(topic, 'Social Post')}
                                >
                                    <Share2 size={16} className="mr-1" />
                                    Post Correction
                                </Button>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => handleAction(topic, 'View Details')}
                                >
                                    <Eye size={16} className="mr-1" />
                                    View Details
                                </Button>
                                <div className="ml-auto text-xs text-text-tertiary dark:text-dark-text-tertiary">
                                    Updated {formatRelativeTime(topic.lastUpdated)}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Action Modal */}
            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title={`${modalType} - ${selectedTopic?.title}`}
                onConfirm={handleConfirm}
                confirmText="Send"
                confirmVariant="primary"
            >
                <div className="space-y-3">
                    <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                        You are about to {modalType.toLowerCase()} for this topic.
                    </p>
                    <div className="p-3 bg-surface dark:bg-dark-background rounded-lg">
                        <p className="text-sm font-medium mb-1">Topic Details:</p>
                        <ul className="text-sm space-y-0.5 text-text-secondary dark:text-dark-text-secondary">
                            <li>• Priority: {selectedTopic?.priority}</li>
                            <li>• Search Count: {formatNumber(selectedTopic?.searchCount || 0)}</li>
                            <li>• States Affected: {selectedTopic?.affectedStates.length}</li>
                        </ul>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Home;
