# MindMate - Exam Wellness Tracker

## Project Overview
MindMate is a Generative AI-powered mental wellness tracker designed specifically for Indian students preparing for NEET, JEE, CUET, CAT, GATE, UPSC, and Board exams. It helps students track their mood, journal their thoughts, detect stress triggers, and get personalized coping strategies.

## Problem Statement
- 20M+ Indian exam aspirants face immense pressure
- 73% report burnout, anxiety, sleep deprivation
- Limited affordable, student-focused mental health tools
- Unhealthy coping habits: social media binges, junk food

## Key Features
- Daily Journal & Mood/Stress Tracking
- AI-Powered Stress Trigger Detection
- Emotional Pattern Analysis
- Personalized Wellness Recommendations
- Empathetic AI Companion
- Healthy Unwinding Alternatives
- Pomodoro Technique, Guilt-Free Fun Time
- Environment Change, Phone-Away Study Mode
- Fixed Sleep Schedule Guidance
- Support System Encouragement
- Emergency Helpline Access

## Tech Stack

### Backend
- FastAPI (Python)
- In-memory storage (for MVP)
- Pydantic (validation)

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- React Router DOM (routing)
- Axios (API calls)

## Setup & Running

### Backend
```bash
cd mindmate-backend
pip install -r requirements.txt
uvicorn main:app --reload
```
API docs at `http://localhost:8000/docs`

### Frontend
```bash
cd mindmate-frontend
npm install
npm run dev
```
App at `http://localhost:5173`

### Run Tests (Backend)
```bash
cd mindmate-backend
pip install pytest httpx
python -m pytest -v
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/profile` | POST | Create/Update user profile |
| `/profile/{name}` | GET | Get user profile |
| `/journal` | POST | Submit journal |
| `/journal/analyze` | POST | Analyze journal & get recommendations |
| `/journal/{user_id}` | GET | Get user journals |
| `/mood` | POST | Submit mood log |
| `/mood/{user_id}` | GET | Get user mood logs |
| `/chat` | POST | Chat with AI companion |
| `/dashboard/{user_id}` | GET | Get dashboard summary |

## Judging Criteria Coverage

| Criterion | Coverage |
|-----------|----------|
| Problem Alignment | 100% - Built specifically for Indian exam aspirants |
| Code Quality | Modular backend, reusable frontend components |
| Security | Input validation, safe AI responses, no secrets exposed |
| Efficiency | Rule-based triggers before AI, lightweight frontend |
| Accessibility | Mobile-first, semantic HTML, keyboard support |
| Testing | Backend unit tests, API tests |

## Demo Flow

1. Open Landing Page
2. Select an exam (NEET/JEE/UPSC etc.)
3. Create profile
4. Go to Journal page
5. Log mood as "stressed", stress level 8/10
6. Enter 5 hours sleep, 7 hours study
7. Write journal about NEET stress and phone distraction
8. Click Analyze
9. View triggers, recommendations, insights
10. Open AI Companion Chat
11. Open Dashboard
12. View Recommendations page
13. Open Support page

## Future Scope
- Hindi support
- Parent/Mentor portal
- Wearable integration
- Guided meditation audio
- Progress badges
- Community support forum
- School integration

## Safety & Responsible AI
- Crisis-safe response with Indian helplines
- No medical claims or diagnoses
- Empathetic, non-preachy tone
- Privacy-first design

## License
MIT License
