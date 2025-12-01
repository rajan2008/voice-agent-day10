# 🎭 Start Your Improv Battle!

Everything is set up and ready to go. Follow these simple steps:

## Step 1: Start LiveKit Server

Open **Terminal 1** and run:
```bash
cd voice-agent-day10/livekit
livekit-server.exe --dev
```

Wait for: `LiveKit server started`

## Step 2: Start Backend Agent

Open **Terminal 2** and run:
```bash
cd voice-agent-day10/backend
.venv\Scripts\activate
python -m src.agent dev
```

Wait for: `🎭 Improv Battle Agent connected and ready!`

## Step 3: Start Frontend

Open **Terminal 3** and run:
```bash
cd voice-agent-day10/frontend
npm run dev
```

Wait for: `Local: http://localhost:3000`

## Step 4: Play!

Open your browser to: **http://localhost:3000**

1. Enter your name
2. Click "Start Improv Battle"
3. Allow microphone access
4. Listen to the AI host
5. Act out the scenarios!
6. Say "End scene" when done
7. Get feedback and continue

## Tips for Great Improv

- **Commit fully** to the character
- **Embrace the absurdity** - the weirder, the better!
- **React naturally** - don't overthink it
- **Have fun** - the host will give you honest feedback
- **Say "End scene"** when you're done with each scenario

## Troubleshooting

**Microphone not working?**
- Check browser permissions
- Make sure no other app is using the mic

**Agent not responding?**
- Check that all 3 terminals are running
- Look for errors in Terminal 2 (backend)

**Connection issues?**
- Restart all 3 services
- Clear browser cache

---

## 🎬 Ready for LinkedIn?

After playing:
1. Record a short video of your session
2. Post on LinkedIn with:
   - Description of Day 10 task
   - Mention building with Murf Falcon TTS
   - Use hashtags: **#MurfAIVoiceAgentsChallenge** and **#10DaysofAIVoiceAgents**
   - Tag Murf AI

Have fun! 🎭🎤
