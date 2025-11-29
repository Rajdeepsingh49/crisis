import { generateResponsePlan, chatWithAI, verifyClaim } from '../services/ai.service.js';

export const generatePlan = async (req, res) => {
    try {
        const { topic } = req.body;
        if (!topic) {
            return res.status(400).json({ error: 'Topic data is required' });
        }
        const plan = await generateResponsePlan(topic);
        res.json(plan);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const chat = async (req, res) => {
    try {
        const { message, context } = req.body;
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }
        const response = await chatWithAI(message, context);
        res.json({ response });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const verify = async (req, res) => {
    try {
        const { claim, audience } = req.body;
        if (!claim) {
            return res.status(400).json({ error: 'Claim text is required' });
        }
        const result = await verifyClaim(claim, audience);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
