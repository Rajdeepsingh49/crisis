import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAnalytics = async (req, res) => {
    try {
        // 1. Time Series Data (Last 90 days)
        const timeSeries = await prisma.dailyMetric.findMany({
            orderBy: { date: 'asc' },
            take: 90
        });

        // 2. Response Metrics (Latest)
        const responseMetrics = await prisma.responseMetric.findFirst({
            orderBy: { updatedAt: 'desc' }
        });

        // 3. Category Breakdown
        const categoryStats = await prisma.claim.groupBy({
            by: ['category'],
            _count: {
                category: true
            }
        });

        const categoryBreakdown = categoryStats.map(stat => ({
            category: stat.category,
            count: stat._count.category
        }));

        res.json({
            timeSeries,
            responseMetrics,
            categoryBreakdown
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch analytics' });
    }
};
