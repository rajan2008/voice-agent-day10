# Quick Start Guide - Day 10 Improv Battle

## 🎭 What You Have

A complete Improv Battle voice agent project with:
- ✅ Backend structure ready
- ✅ Frontend fully themed (purple/pink improv theme)
- ✅ 10 improv scenarios ready to use
- ✅ LiveKit server included

## ⚠️ What You Need to Provide

**IMPORTANT**: Replace `backend/src/agent.py` with your actual agent implementation!

The current `agent.py` is just a placeholder. Your implementation should include:
- Improv host persona
- Game state management
- Scenario presentation
- Varied reactions (supportive/critical/mixed)
- Closing summary

## 🚀 Quick Setup (3 Steps)

### 1. Add Your API Keys

Create `backend/.env.local`:
```env
LIVEKIT_URL=ws://localhost:7880
LIVEKIT_API_KEY=devkey
LIVEKIT_API_SECRET=secret
MURF_API_KEY=your_murf_key_here
OPENAI_API_KEY=your_openai_key_here
```

Create `frontend/.env.local`:
```env
LIVEKIT_URL=http://localhost:7880
NEXT_PUBLIC_LIVEKIT_URL=ws://localhost:7880
```

### 2. Install Dependencies

```bash
# Backend
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements-api.txt

# Frontend
cd ../frontend
npm install
```

### 3. Run Everything

```bash
# From project root
./start_app.sh
```

Or manually in 3 terminals:
```bash
# Terminal 1
cd livekit
livekit-server.exe --dev

# Terminal 2
cd backend
.venv\Scripts\activate
python -m src.agent dev

# Terminal 3
cd frontend
npm run dev
```

## 🎮 Test It

1. Open `http://localhost:3000`
2. Enter your name
3. Click "Start Improv Battle"
4. Perform improv scenarios!

## 📝 Available Scenarios

Your agent can use these from `scenarios.py`:
1. Time-travelling tour guide
2. Waiter with escaped food
3. Returning cursed object
4. Barista with portal latte
5. Haunted computer tech support
6. Living dinosaur bones
7. Sentient house for sale
8. Sentient overdue book
9. Time-traveling plane
10. Mayoral goldfish

## 🎨 Theme Colors

- Primary: Purple `#9333ea`
- Secondary: Pink `#ec4899`
- All UI updated to match improv theme

## 📚 Full Documentation

See `SETUP.md` for complete details and `README.md` for project overview.
