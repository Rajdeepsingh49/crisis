import { useEffect, useRef } from 'react';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { Card } from '../components/Card';
import { formatNumber } from '../utils/helpers';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { timeSeriesConfig, donutConfig, sparklineConfig } from '../utils/chartConfig';
import { TrendingUp, TrendingDown, Send, Share2, Mail } from 'lucide-react';
import { Spinner } from '../components/Spinner';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

const Analytics = () => {
    const { timeSeries = [], categoryBreakdown = [], stateStats = [], responseMetrics = {}, loading, error } = useData();
    const { isDark } = useTheme();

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

    // Time series chart data
    const timeSeriesData = {
        labels: timeSeries.map(d => d.date.slice(5)), // MM-DD format
        datasets: [
            {
                label: 'Verifications',
                data: timeSeries.map(d => d.verifications),
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            },
            {
                label: 'False Claims',
                data: timeSeries.map(d => d.falseClaims),
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };

    // Category breakdown chart data
    const categoryData = {
        labels: categoryBreakdown.map(c => c.category),
        datasets: [
            {
                data: categoryBreakdown.map(c => c.count),
                backgroundColor: [
                    '#ef4444', // Health - red
                    '#f97316', // Disaster - orange
                    '#eab308', // Government - yellow
                    '#8b5cf6'  // Other - purple
                ],
                borderWidth: 0
            }
        ]
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold mb-1">Analytics</h1>
                <p className="text-text-secondary dark:text-dark-text-secondary">
                    Visualize trends and response effectiveness
                </p>
            </div>

            {/* Time Series Chart */}
            <Card className="p-4">
                <h2 className="text-lg font-semibold mb-3">Verifications Over Time</h2>
                <div className="h-80">
                    <Line data={timeSeriesData} options={timeSeriesConfig(isDark)} />
                </div>
            </Card>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Category Breakdown */}
                <Card className="p-4">
                    <h2 className="text-lg font-semibold mb-3">Category Breakdown</h2>
                    <div className="h-64 flex items-center justify-center">
                        <Doughnut data={categoryData} options={donutConfig(isDark)} />
                    </div>
                </Card>

                {/* Response Metrics */}
                <Card className="p-4">
                    <h2 className="text-lg font-semibold mb-3">Response Metrics</h2>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-surface dark:bg-dark-background rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-status-low/10 rounded-lg">
                                    <Send className="text-status-low" size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                        SMS Sent
                                    </p>
                                    <p className="text-xl font-bold">{formatNumber(responseMetrics.smsSent)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-surface dark:bg-dark-background rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-status-monitoring/10 rounded-lg">
                                    <Share2 className="text-status-monitoring" size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                        Social Posts
                                    </p>
                                    <p className="text-xl font-bold">{formatNumber(responseMetrics.socialPosts)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-surface dark:bg-dark-background rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-status-success/10 rounded-lg">
                                    <Mail className="text-status-success" size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                        Email Campaigns
                                    </p>
                                    <p className="text-xl font-bold">{formatNumber(responseMetrics.emailCampaigns)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-3 bg-surface dark:bg-dark-background rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                                <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                    Total Reach
                                </p>
                                <p className="text-lg font-bold">{formatNumber(responseMetrics.totalReach)}</p>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                    Engagement Rate
                                </p>
                                <p className="text-lg font-bold">{(responseMetrics.engagementRate * 100).toFixed(0)}%</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Top 10 States Table */}
            <Card className="p-4">
                <h2 className="text-lg font-semibold mb-3">Top 10 States by Claim Volume</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="border-b border-border dark:border-dark-border">
                            <tr>
                                <th className="px-3 py-2 text-left text-sm font-semibold">Rank</th>
                                <th className="px-3 py-2 text-left text-sm font-semibold">State</th>
                                <th className="px-3 py-2 text-right text-sm font-semibold">Claim Count</th>
                                <th className="px-3 py-2 text-right text-sm font-semibold">Trend</th>
                                <th className="px-3 py-2 text-right text-sm font-semibold">7-Day Activity</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stateStats.map((state, index) => (
                                <tr
                                    key={state.state}
                                    className="border-b border-border dark:border-dark-border last:border-b-0 hover:bg-surface dark:hover:bg-dark-background transition-colors"
                                >
                                    <td className="px-3 py-3 text-sm font-semibold text-text-tertiary dark:text-dark-text-tertiary">
                                        #{index + 1}
                                    </td>
                                    <td className="px-3 py-3 text-sm font-medium">{state.state}</td>
                                    <td className="px-3 py-3 text-sm text-right font-semibold">
                                        {formatNumber(state.claimCount)}
                                    </td>
                                    <td className="px-3 py-3 text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            {state.trend >= 0 ? (
                                                <TrendingUp size={14} className="text-status-critical" />
                                            ) : (
                                                <TrendingDown size={14} className="text-status-success" />
                                            )}
                                            <span className={`text-sm font-semibold ${state.trend >= 0 ? 'text-status-critical' : 'text-status-success'}`}>
                                                {state.trend >= 0 ? '+' : ''}{state.trend}%
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        <div className="h-8 w-24 ml-auto">
                                            <Sparkline data={state.sparklineData} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

// Sparkline component
const Sparkline = ({ data }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Calculate points
        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;
        const stepX = width / (data.length - 1);

        // Draw line
        ctx.beginPath();
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;

        data.forEach((value, index) => {
            const x = index * stepX;
            const y = height - ((value - min) / range) * height;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Fill area
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
        ctx.fill();
    }, [data]);

    return <canvas ref={canvasRef} width={96} height={32} className="w-full h-full" />;
};

export default Analytics;
