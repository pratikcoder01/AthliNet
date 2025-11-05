import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/send', requireAuth, (req, res) => {
  const io = req.app.get('io');
  const { roomId, message } = req.body;
  const payload = { roomId, message, userId: req.user.id, at: Date.now() };
  io.to(roomId).emit('chat:message', payload);
  res.json({ ok: true });
});

export default router;

