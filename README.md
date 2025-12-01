# Day 10 – Voice Improv Battle 🎭

A voice-first improv game show where an AI host gives you scenarios to act out and reacts to your performance.

## Game Concept

This is a **short-form improv performance game** where:

1. The AI host sets up an improv scenario (e.g., "You are a barista who has to tell a customer that their latte is actually a portal to another dimension")
2. You (the player) act it out
3. The host reacts with varied feedback - sometimes supportive, sometimes critical, but always respectful
4. After 3-5 rounds, the host provides a closing summary of your improv style

## Features

- **Single-player improv mode** with AI host
- **Realistic host reactions** - not always positive, keeps it interesting
- **Game state tracking** - rounds, phases, player performance
- **Varied improv scenarios** - different characters and situations each round
- **Closing summary** - personalized feedback on your improv style

## Quick Start 🚀

### Prerequisites

- Python 3.12+
- Node.js 18+
- Your API keys (already configured!)

### Running the Application

**Option 1: Start Everything (3 terminals)**

Terminal 1 - LiveKit Server:
```bash
cd voice-agent-day10/livekit
livekit-server.exe --dev
```

Terminal 2 - Backend Agent:
```bash
cd voice-agent-day10/backend
.venv\Scripts\activate
python -m src.agent dev
```

Terminal 3 - Frontend:
```bash
cd voice-agent-day10/frontend
npm run dev
```

Then open: **http://localhost:3000**

## How to Play

1. Enter your name
2. Click "Start Improv Battle"
3. Listen to the host's scenario
4. Act it out in character
5. Say "End scene" or pause when done
6. Listen to the host's reaction
7. Continue for 3-5 rounds
8. Receive your closing summary

## Improv Scenarios

Your AI host will choose from 10 creative scenarios:

1. Time-travelling tour guide explaining smartphones to someone from the 1800s
2. Restaurant waiter whose order has escaped the kitchen
3. Customer returning a cursed object to a skeptical shop owner
4. Barista explaining that a latte is a portal to another dimension
5. Tech support for a haunted computer
6. Museum guide with living dinosaur bones
7. Real estate agent selling a sentient house
8. Librarian with a sentient overdue book
9. Flight attendant on a time-traveling plane
10. Pet store employee with a mayoral goldfish

## Project Structure

```
voice-agent-day10/
├── backend/
│   ├── src/
│   │   ├── agent.py          # Main agent with improv host logic
│   │   ├── scenarios.py      # 10 improv scenarios
│   │   └── __init__.py
│   ├── .env.local            # ✓ Configured with your API keys
│   └── pyproject.toml
├── frontend/
│   ├── components/
│   │   └── app/
│   │       ├── welcome-view.tsx    # Landing page
│   │       ├── session-view.tsx    # Game interface
│   │       ├── voice-visualizer.tsx # Voice waves
│   │       └── chat-message.tsx    # Message display
│   ├── .env.local            # ✓ Configured
│   └── package.json
└── livekit/
    └── livekit-server.exe
```

## Technologies Used

- **LiveKit** - Real-time voice communication
- **Murf AI Falcon** - Ultra-fast text-to-speech
- **Google Gemini** - LLM for host personality and reactions
- **Deepgram** - Speech-to-text
- **Next.js** - Frontend framework
- **Python** - Backend agent

## Part of Murf AI Voice Agent Challenge

This project is part of the **#MurfAIVoiceAgentsChallenge** - **#10DaysofAIVoiceAgents**

Building voice agents with the fastest TTS API - Murf Falcon.

---

## ✅ Setup Status

- ✓ Backend virtual environment created
- ✓ Backend dependencies installed
- ✓ Backend .env.local configured with API keys
- ✓ Frontend dependencies installed
- ✓ Frontend .env.local configured
- ✓ Agent implementation complete
- ✓ 10 improv scenarios ready
- ✓ Custom UI with purple/pink theme

**Ready to play!** Just start the 3 services and open your browser.
