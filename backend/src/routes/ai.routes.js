import express from 'express';
import { generatePlan, chat, verify } from '../controllers/ai.controller.js';

const router = express.Router();

router.post('/plan', generatePlan);
router.post('/chat', chat);
router.post('/verify', verify);

export default router;
