import express from 'express';
import { getClaims } from '../controllers/claim.controller.js';

const router = express.Router();

router.get('/', getClaims);

export default router;
