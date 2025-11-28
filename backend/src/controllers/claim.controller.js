import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getClaims = async (req, res) => {
    try {
        const { status, priority, search, page = 1, limit = 50 } = req.query;
        const skip = (page - 1) * limit;

        const where = {};
        if (status && status !== 'All') where.status = status;
        if (search) {
            where.text = { contains: search };
        }
        // Priority filter would need to join with Topic, complex for now, skipping or adding relation filter
        if (priority && priority !== 'All') {
            where.topic = { priority: priority };
        }

        const [claims, total] = await prisma.$transaction([
            prisma.claim.findMany({
                where,
                skip: parseInt(skip),
                take: parseInt(limit),
                orderBy: { timestamp: 'desc' },
                include: { topic: true }
            }),
            prisma.claim.count({ where })
        ]);

        res.json({
            claims,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch claims' });
    }
};
