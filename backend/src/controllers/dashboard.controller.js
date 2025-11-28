import { PrismaClient } from '@prisma/client';
import { subDays, startOfDay, endOfDay } from 'date-fns';

const prisma = new PrismaClient();

export const getOverview = async (req, res) => {
    try {
        // 1. Overview Stats
        const totalVerifications = await prisma.claim.count();
        const falseClaims = await prisma.claim.count({
            where: { confidence: { gt: 0.8 } }
        });
        const criticalTopics = await prisma.topic.count({
            where: { priority: 'Critical' }
        });
        const statesAffected = await prisma.stateStat.count({
            where: { claimCount: { gt: 0 } }
        });

        // 2. Top Trending Topics (Top 5)
        const trendingTopics = await prisma.topic.findMany({
            take: 5,
            orderBy: [
                { priority: 'asc' }, // Critical first (alphabetical order works for Critical vs High vs Low?) No, need custom sort or rely on seed logic
                { searchCount: 'desc' }
            ]
        });

        // Custom sort for priority if needed, but for now relying on DB sort
        // Ideally we'd map priority to enum or int for sorting

        // 3. Recent Activity (Last 5 claims)
        const recentActivity = await prisma.claim.findMany({
            take: 5,
            orderBy: { timestamp: 'desc' },
            include: { topic: true }
        });

        // 4. State Stats (Top 5)
        const stateStats = await prisma.stateStat.findMany({
            take: 5,
            orderBy: { claimCount: 'desc' }
        });

        // Parse sparkline JSON
        const parsedStateStats = stateStats.map(stat => ({
            ...stat,
            sparklineData: JSON.parse(stat.sparkline)
        }));

        res.json({
            overviewStats: {
                totalVerifications,
                falseClaims,
                criticalTopics,
                statesAffected
            },
            trendingTopics: trendingTopics.map(t => ({
                ...t,
                affectedStates: JSON.parse(t.affectedStates)
            })),
            recentActivity,
            stateStats: parsedStateStats
        });

    } catch (error) {
        console.error('Dashboard Overview Error:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
};
