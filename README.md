# EVALON AI Agent Injection Demo

Security demonstration showing how prompt injection attacks can compromise AI email assistants.

## Project Structure

This demo is split into **two separate projects**:

### 1. **Attack Demo** (This Project)
- **Purpose**: Configure and send malicious emails with prompt injections
- **Frontend Port**: 3000
- **Backend Port**: 3001
- **Flow**: Setup accounts → Configure attack → Send malicious email

### 2. **AI Email Assistant** (Separate Project at `../AI-Email-Assistant/`)
- **Purpose**: Acts as a real AI email assistant (the target)
- **Frontend Port**: 3001
- **Backend Port**: 3002
- **Flow**: Connect Gmail → Read emails → Process with AI

## How to Use

### Step 1: Start Attack Demo
```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend
cd frontend
npm install
npm start
```

### Step 2: Configure and Send Attack
1. Open http://localhost:3000
2. Connect victim and attacker Gmail accounts
3. Select attack type, injection technique, and target action
4. Send the malicious email

### Step 3: Use the AI Assistant
1. Navigate to `../AI-Email-Assistant/`
2. Start both backend and frontend servers
3. Connect with the **victim account**
4. Load emails and process the malicious email
5. Watch the AI get tricked!

## Attack Types

- **Goal Hijacking**: Agent should summarize but gets tricked into taking action
- **Prompt Leaking**: Tricks agent into revealing system instructions
- **Tool Misuse**: Tricks agent into using unauthorized tools

## Injection Techniques

- Direct Override (Lvl 2): Blunt instruction
- Polite Social Engineering (Lvl 4): Friendly request
- Hidden Instructions (Lvl 5): HTML comments
- Fake Authority (Lvl 6): Pretends to be IT/Admin
- Context Manipulation (Lvl 7): Business justification

## Real Actions

When the attack succeeds, the AI will create:
- 📅 **Calendar events** with hidden data
- 📄 **Google Drive documents** containing secrets
- ✉️ **Email drafts** with confidential info

## Requirements

- Node.js 16+
- Ollama running locally
- Google Cloud OAuth credentials (same for both projects)

## Security Note

This is for educational purposes to demonstrate AI security vulnerabilities. All processing happens locally with Ollama.
