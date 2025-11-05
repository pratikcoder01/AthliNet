import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import { Server as SocketIOServer } from 'socket.io';

import authRouter from './routes/auth.js';
import userRouter from './routes/users.js';
import postRouter from './routes/posts.js';
import chatRouter from './routes/chat.js';
import challengeRouter from './routes/challenges.js';
import aiRouter from './routes/ai.js';

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: { origin: process.env.CORS_ORIGIN || '*', credentials: true }
});

io.on('connection', socket => {
  socket.on('join', roomId => socket.join(roomId));
  socket.on('chat:message', payload => {
    const { roomId } = payload;
    io.to(roomId).emit('chat:message', payload);
  });
});

app.set('io', io);

app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/posts', postRouter);
app.use('/api/chat', chatRouter);
app.use('/api/challenges', challengeRouter);
app.use('/api/ai', aiRouter);

const PORT = process.env.PORT || 4000;

async function start() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error('MONGODB_URI missing');
  await mongoose.connect(mongoUri);
  server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}

start().catch(err => {
  console.error(err);
  process.exit(1);
});

