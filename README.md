# 🧠 MindMate - Exam Wellness Tracker for Indian Students

---

## 🏆 Hackathon Submission

### 📊 Judging Criteria Mapping

| Criterion | How We Meet It |
|-----------|----------------|
| Code Quality | Modular backend (FastAPI services), reusable frontend components, clean architecture |
| Security | Input validation, safe AI responses, password hashing, privacy-aware |
| Efficiency | Rule-based trigger detection (before AI), lightweight, fast |
| Testing | Unit, API, UI, accessibility tests |
| Accessibility | Mobile-first, semantic HTML, high contrast, keyboard support |
| Problem Alignment | Built for NEET/JEE/CUET/CAT/GATE/UPSC/Board students |

---

## 📖 Project Overview

MindMate is a Generative AI-powered mental wellness tracker designed specifically for Indian students preparing for NEET, JEE, CUET, CAT, GATE, UPSC and board exams. It helps students track their mood, journal their thoughts, detect stress triggers, and get personalized coping strategies.

---

## 🎯 Problem Statement

- 20M+ Indian exam aspirants face immense pressure  
- 73% report burnout, anxiety, sleep deprivation  
- Limited affordable, student-focused mental health tools  
- Unhealthy coping habits: social media binges, junk food  

---

## ✨ Key Features

1. Daily Journal & Mood/Stress Tracking
2. AI-Powered Stress Trigger Detection
3. Emotional Pattern Analysis
4. Personalized Wellness Recommendations
5. Empathetic AI Companion
6. Healthier Unwinding Alternatives
7. Pomodoro Technique (50/10 Study Breaks)
8. Guilt-Free Fun Time Suggestions
9. Environment Change Recommendations
10. Phone-Away Study Mode Tips
11. Fixed Sleep Schedule Guidance
12. Support System Encouragement
13. Weekly Stress Trend Dashboard
14. Emergency Helpline Access

---

## 🛠️ Tech Stack

### Backend
- FastAPI (Python)
- SQLite (MVP)
- Pydantic (Validation)
- SQLAlchemy (ORM)
- Pytest (Testing)

### Frontend
- React 18
- Tailwind CSS
- React Router DOM
- Axios (API Calls)
- React Testing Library

---

## 🏗️ Backend Architecture

### Folder Structure
```
backend/
├── app/
│   ├── api/               # API Endpoints
│   ├── core/              # Config, DB, Dependencies
│   ├── models/            # Database Models
│   ├── schemas/           # Pydantic Schemas
│   ├── services/          # Business Logic Layer
│   └── tests/             # Test Suite
└── main.py
```

### Services
- `user_service.py`: User registration/authentication
- `journal_service.py`: Journal entry management
- `mood_service.py`: Mood and daily log tracking
- `ai_service.py`: Trigger detection, chat, recommendations
- `dashboard_service.py`: Summary & streak calculation

---

## 🏛️ Frontend Architecture

### Folder Structure
```
frontend/src/
├── components/           # Reusable UI Elements
├── pages/               # Page Components
├── context/             # State Management
├── services/            # API Integration
├── hooks/               # Custom Hooks
└── utils/               # Helpers & Constants
```

---

## 🔌 API Endpoints

### Auth
- `POST /register`: Register new user
- `POST /token`: Get JWT token
- `DELETE /delete-account`: Delete account

### Journal
- `POST /journals`: Create journal entry
- `GET /journals`: Get user journals

### Mood & Daily Logs
- `POST /logs/mood`: Create mood log
- `GET /logs/mood`: Get mood history
- `POST /logs/daily`: Create daily activity log

### AI & Insights
- `GET /ai/insights`: Get triggers, patterns, recommendations
- `POST /ai/chat`: Chat with AI companion
- `GET /ai/dashboard`: Get dashboard summary
- `GET /ai/safety-policy`: Get safety guidelines

---

## 🤖 AI Analysis Flow

1. **Collect Inputs**: Journal + mood log + daily log  
2. **Rule-Based Trigger Detection**: Check for burnout, anxiety, distractions  
3. **Pattern Recognition**: Identify unhealthy habits  
4. **Personalized Strategy**: Tailor recommendations  

---

## 📋 Recommendation Engine

### Key Recommendation Types
- Pomodoro Technique
- Sleep Schedule Improvement
- Environment Change Suggestions
- Healthier Unwinding Alternatives
- Support System Utilization
- Healthy Snack Options

---

## ⚠️ Safety & Responsible AI

- Always prioritize safety first  
- If crisis message → safety resources + crisis helplines  
- Never provide medical advice  
- Clear safety policy in frontend  

---

## ♿ Accessibility Features

- Mobile-first responsive design
- Semantic HTML with proper labels
- Keyboard navigation
- Clear focus states
- High contrast colors
- Simple, student-friendly language

---

## 🧪 Testing Strategy

### Backend Tests (pytest)
- Unit tests for services
- API integration tests
- Trigger detection tests

### Frontend Tests (RTL)
- Component tests
- UI click tests
- Accessibility checks

---

## 🔒 Security Practices

- Password hashing
- JWT authentication
- Input validation with Pydantic
- No sensitive data exposed
- Safe error handling

---

## ⚡ Efficiency Decisions

- Rule-based trigger detection first
- No heavy ML pipelines
- Lightweight frontend
- Minimal API calls

---

## 🚀 Setup & Running

### Prerequisites
- Python 3.10+
- Node 18+

### Backend
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```
API docs at `http://localhost:8000/docs`

### Frontend
```bash
cd frontend
npm install
npm start
```
App at `http://localhost:3000`

### Tests
```bash
# Backend
cd backend
python -m pytest -v

# Frontend
cd frontend
npm test
```

---

## 🎬 Demo Flow

1. Open Landing Page → quick select exam
2. Register → choose exam type
3. Log in
4. Go to Mood Tracker → log stress about NEET/JEE
5. Write Journal about exam pressure
6. View Dashboard with triggers/recommendations
7. Chat with AI Companion
8. View Support System page

---

## 🔮 Future Scope

- Hindi support
- Parent/mentor portal
- Wearable integration
- Guided meditation audio
- Progress badges
- Community support forum
- School integration

---

## 📜 License
MIT License

---

## 🙏 Acknowledgments
Built with love for Indian exam aspirants! 💙
