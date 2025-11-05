import { Router } from 'express';
import Post from '../models/Post.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (_req, res) => {
  const posts = await Post.find().populate('author', 'name avatarUrl').sort({ createdAt: -1 });
  res.json(posts);
});

router.post('/', requireAuth, async (req, res) => {
  const post = await Post.create({ ...req.body, author: req.user.id });
  res.status(201).json(post);
});

export default router;

