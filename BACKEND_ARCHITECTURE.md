# Backend Architecture - Mental Wellness Tracker

## 1. Backend Folder Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI entry point
│   ├── api/
│   │   ├── __init__.py
│   │   ├── auth.py           # Authentication endpoints
│   │   ├── journal.py      # Journal endpoints
│   │   ├── mood.py         # Mood & daily log endpoints
│   │   └── ai.py           # AI & insights endpoints
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py        # Configuration & settings
│   │   ├── database.py     # Database setup
│   │   └── dependencies.py # Auth dependencies
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py         # User model
│   │   ├── journal.py      # Journal model
│   │   └── mood.py         # Mood & daily log models
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── user.py         # User schemas
│   │   ├── journal.py      # Journal schemas
│   │   ├── mood.py         # Mood schemas
│   │   └── ai.py           # AI schemas
│   ├── services/
│   │   ├── __init__.py
│   │   ├── user_service.py      # User business logic
│   │   ├── journal_service.py   # Journal business logic
│   │   ├── mood_service.py      # Mood business logic
│   │   ├── ai_service.py        # AI & analysis logic
│   │   └── dashboard_service.py # Dashboard logic
│   └── tests/
│       └── __init__.py
├── requirements.txt
└── mental_wellness.db (SQLite database - created automatically)
```

## 2. Database Models

### User
- **id**: Primary key
- **username**: Unique username
- **email**: Unique email
- **hashed_password**: Securely hashed password
- **exam_type**: NEET/JEE/CUET/CAT/GATE/UPSC/BOARD
- **language**: Preferred language (en default)
- **created_at/updated_at**: Timestamps

### Journal
- **id**: Primary key
- **user_id**: Foreign key to User
- **content**: Journal text
- **created_at/updated_at**: Timestamps

### MoodLog
- **id**: Primary key
- **user_id**: Foreign key to User
- **mood**: happy/neutral/sad/anxious/stressed/motivated
- **stress_level**: 1-10 scale
- **notes**: Optional text
- **created_at**: Timestamp

### DailyLog
- **id**: Primary key
- **user_id**: Foreign key to User
- **date**: Date of log
- **sleep_hours**: Float (0-24)
- **sleep_quality**: 1-5 scale
- **study_hours**: Float (0-24)
- **distractions**: Text
- **physical_activity**: Text
- **environment_change**: Text
- **cravings_managed**: Text
- **created_at**: Timestamp

## 3. API Endpoints

### Authentication (`/`)
- `POST /register` - Register new user
- `POST /token` - Login and get access token

### Journals (`/journals`)
- `POST /journals` - Create journal
- `GET /journals` - List all journals
- `GET /journals/{id}` - Get specific journal
- `PUT /journals/{id}` - Update journal
- `DELETE /journals/{id}` - Delete journal

### Mood & Daily Logs (`/logs`)
- `POST /logs/mood` - Create mood log
- `GET /logs/mood` - Get mood logs
- `POST /logs/daily` - Create daily log
- `GET /logs/daily` - Get daily logs

### AI & Insights (`/ai`)
- `GET /ai/insights` - Get stress triggers, emotional patterns, recommendations
- `POST /ai/chat` - Chat with AI companion
- `GET /ai/dashboard` - Get dashboard summary

## 4. Service Layer Design

### UserService (`user_service.py`)
- `create_user()` - Hash password and create user
- `authenticate_user()` - Verify credentials
- `create_access_token()` - Generate JWT token

### JournalService (`journal_service.py`)
- `create_journal()` - Create new journal
- `get_journals_by_user()` - List user's journals
- `update_journal()` - Update existing journal
- `delete_journal()` - Delete journal

### MoodService (`mood_service.py`)
- `create_mood_log()` - Log mood
- `get_mood_logs_by_user()` - Get mood history
- `create_daily_log()` - Log daily activity
- `get_daily_logs_by_user()` - Get daily logs

### AIService (`ai_service.py`)
- `analyze_stress_triggers()` - Detect stress triggers
- `analyze_emotional_patterns()` - Analyze mood trends
- `generate_recommendations()` - Personalized tips
- `check_safety_concern()` - Detect distress
- `generate_chat_response()` - AI companion responses

### DashboardService (`dashboard_service.py`)
- `get_dashboard_summary()` - Aggregate stats

## 5. Request & Response Schemas

- All endpoints use Pydantic schemas for validation
- Input validation for all fields (min/max lengths, value ranges, patterns)
- Sensitive data (passwords) never returned in responses

## 6. Safety Rules

### Safety Keywords Monitored:
- Suicide, self-harm, hopelessness language
- Immediate safety response triggered
- Indian mental health helplines provided:
  - AASRA: 9820466726
  - iCall: 9152987821
  - Vandrevala: 1860-2662-345

### Security Measures:
- Password hashing with bcrypt
- JWT token authentication
- Input sanitization
- No sensitive data leakage
- CORS configured
- Error messages don't expose system details

## 7. Frontend Connection

### How Frontend Backend Integration:
1. **Authentication Flow**:
   - Frontend sends credentials → `POST /token` → gets JWT token
   - Token stored securely (localStorage/secure cookie)
   - All subsequent requests include `Authorization: Bearer <token>` header

2. **Data Flow**:
   - Frontend makes HTTP requests to FastAPI endpoints
   - JSON request/response format
   - CORS enabled for frontend domain(s)

3. **API Usage**:
   - RESTful API design
   - All endpoints documented at `/docs` (Swagger UI)
   - Interactive API docs available at `/redoc`

4. **Real-time Features (Future)**:
   - WebSocket support can be added later for real-time chat
