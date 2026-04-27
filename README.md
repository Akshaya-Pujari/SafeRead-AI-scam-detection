# SafeRead — AI-Powered Scam Detection for Immigrants & ESL Users

> Built for the SFSU Student AI Awards | Sai Akshaya Pujari

## What it does

SafeRead analyzes suspicious text messages, emails, and letters and explains exactly what is wrong — in plain language a non-native English speaker can act on immediately.

Most scam detection tools block threats silently or use technical jargon. SafeRead is different. It was built specifically for immigrants and ESL users who are disproportionately targeted by scammers and often have no trusted person nearby to help.

## Live Demo

[Watch the pitch video →] (https://drive.google.com/file/d/1ex7FeRkl7mOvy0PIh8_Nq3he-DKIInmE/view?usp=sharing)

## The Problem

> "The problem is not detection. It is comprehension."

According to the FTC, Americans lose over $10 billion to scams every year. Non-native English speakers are disproportionately targeted because urgency and authority are harder to question in a second language. No existing tool explains what is wrong in plain language.

## How it works — 3-Layer AI Pipeline

```
Suspicious message
       ↓
Layer 1 — Heuristic Pre-Scanner (pure Python, no API)
  · Regex pattern matching
  · Flags: suspicious links, urgency keywords, spoofed domains,
    phone numbers, ALL CAPS phrases
       ↓
Layer 2 — Tone Analyzer (Groq API — focused prompt)
  · Identifies psychological manipulation tactics
  · Labels: FEAR, FALSE_URGENCY, AUTHORITY_IMPERSONATION, REWARD_BAIT
       ↓
Layer 3 — Explanation Engine (Groq API — context-enriched prompt)
  · Takes Layer 1 flags + Layer 2 tactics as input context
  · Generates: risk score (0–100), plain-language explanation,
    recommended action
  · Grade 6 English readability — enforced by prompt
       ↓
Risk score + tactic tags + plain-language explanation + action
```

**Key architectural decision:** Context injection between layers. Layer 3 receives the structured output of Layers 1 and 2 as context, making each layer smarter than it would be alone.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite + Tailwind CSS |
| Backend | Python + FastAPI |
| AI | Groq API (llama-3.3-70b-versatile) |
| Layer 1 | Pure Python (regex, no AI) |
| Styling | Custom CSS — warm beige, high contrast |

## Features

- ✅ 3-layer AI pipeline with context injection
- ✅ Risk score 0–100 with SAFE / SUSPICIOUS / DANGEROUS rating
- ✅ Tactic detection: Fear, False Urgency, Authority Impersonation, Reward Bait
- ✅ Grade 6 readability explanation — by design, for ESL users
- ✅ Session-based scan history
- ✅ Works with text messages, emails, and letters
- ✅ Full-stack: React frontend + FastAPI backend

## Running locally

### Backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install fastapi uvicorn requests python-dotenv
```

Create a `.env` file in `backend/`:
```
GROQ_API_KEY=your_groq_api_key_here
```

Start the server:
```bash
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## Who it's for

- **Immigrants** navigating a new country and a new language
- **ESL users** who may not catch subtle English manipulation cues
- **Families** who want to help parents and grandparents stay safe online

## Project context

Built for the SFSU Student AI Awards (Apri2026).  

Category: Societal Impacts & Perspectives  
Author: Sai Akshaya Pujari