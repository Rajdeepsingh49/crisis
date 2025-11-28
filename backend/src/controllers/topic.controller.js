import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getTopics = async (req, res) => {
    try {
        const { status, priority, search } = req.query;

        const where = {};
        if (status && status !== 'All') where.status = status;
        if (priority && priority !== 'All') where.priority = priority;
        if (search) {
            where.title = { contains: search };
        }

        const topics = await prisma.topic.findMany({
            where,
            orderBy: { searchCount: 'desc' }
        });

        const parsedTopics = topics.map(t => ({
            ...t,
            affectedStates: JSON.parse(t.affectedStates)
        }));

        res.json(parsedTopics);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch topics' });
    }
};

export const getTopicById = async (req, res) => {
    try {
        const { id } = req.params;
        const topic = await prisma.topic.findUnique({
            where: { id },
            include: { claims: true }
        });

        if (!topic) {
            return res.status(404).json({ error: 'Topic not found' });
        }

        res.json({
            ...topic,
            affectedStates: JSON.parse(topic.affectedStates)
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch topic details' });
    }
};
