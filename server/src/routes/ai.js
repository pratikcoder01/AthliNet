import { Router } from 'express';
import axios from 'axios';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const base = process.env.AI_ENGINE_URL || 'http://localhost:8000';

router.post('/pose', requireAuth, async (req, res) => {
  const { videoUrl } = req.body;
  const { data } = await axios.post(`${base}/pose/estimate`, { videoUrl });
  res.json(data);
});

router.post('/recommend', requireAuth, async (req, res) => {
  const { profile } = req.body;
  const { data } = await axios.post(`${base}/recommend`, { profile });
  res.json(data);
});

router.post('/toxicity', requireAuth, async (req, res) => {
  const { text } = req.body;
  const { data } = await axios.post(`${base}/moderate/toxicity`, { text });
  res.json(data);
});

router.post('/voice', requireAuth, async (req, res) => {
  const { poseSummary } = req.body;
  const { data } = await axios.post(`${base}/voice/feedback`, { poseSummary });
  res.json(data);
});

export default router;

