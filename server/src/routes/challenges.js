import { Router } from 'express';
import Challenge from '../models/Challenge.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (_req, res) => {
  const items = await Challenge.find().sort({ createdAt: -1 });
  res.json(items);
});

router.post('/', requireAuth, async (req, res) => {
  const item = await Challenge.create(req.body);
  res.status(201).json(item);
});

export default router;

