# AthliNet – AI-Powered Social Network for Athletes

Train. Connect. Rise.

## Tech Stack
- Client: React + Vite, TailwindCSS, Framer Motion, Lottie, Three.js
- Server: Node.js, Express, MongoDB (Mongoose), JWT Auth, Socket.io, Cloudinary
- AI Engine: FastAPI, OpenCV, MediaPipe, TensorFlow
- Deploy: Vercel (client), Render (server), Railway (AI), MongoDB Atlas

## Monorepo
- client/ – Frontend app
- server/ – API & WebSocket
- ai_engine/ – AI microservices

## Quickstart
1. Create .env files (see server/.env.example and ai_engine/.env.example).
2. Install deps for all workspaces:
   npm run install:all
3. Run all services concurrently:
   npm run dev

Client: http://localhost:5173, Server: http://localhost:4000, AI Engine: http://localhost:8000

## Scripts
- npm run dev – start client, server, and ai_engine concurrently
- npm run install:all – install deps for all packages

## Deployment
- Client on Vercel, Server on Render, AI on Railway. See deployment notes inside each folder.

## License
MIT

