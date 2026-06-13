# 🧪 Mental Wellness Tracker - Testing Guide

## 📁 Test Folder Structure

```
backend/
├── pytest.ini                      # Pytest configuration
├── requirements.txt                # Dependencies (including pytest & httpx)
└── app/
    └── tests/
        ├── __init__.py
        ├── conftest.py             # Pytest fixtures and test setup
        ├── test_services.py        # Unit tests for service functions
        └── test_api.py             # API integration tests using TestClient
```


## 🚀 How to Run Tests

### Step 1: Install Dependencies
```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### Step 2: Run All Tests
```powershell
pytest -v
```

### Step 3: Run with Coverage (Optional)
```powershell
pip install pytest-cov
pytest --cov=app --cov-report=html
```

### Step 4: Run Specific Test Files
```powershell
# Run only service tests
pytest app/tests/test_services.py -v

# Run only API tests
pytest app/tests/test_api.py -v
```


## 📋 Test Cases Overview

### 1. Unit Tests (`test_services.py`)

| Test Class | What It Validates |
|------------|-------------------|
| `TestSafetyFunctions` | - Safety concern detection<br>- Crisis-safe responses<br>- Helpline resources included |
| `TestTriggerDetection` | - All 8 trigger types defined<br>- Triggers detected from mood logs<br>- Triggers detected from journals |
| `TestRecommendationGeneration` | - Pomodoro (50/10) recommended on high stress<br>- Sleep recommendations on low sleep<br>- Guilt-free fun time on long study hours<br>- All recommendation types available |
| `TestDashboardFunctions` | - Streak calculation (empty, 1-day, multi-day)<br>- Dashboard summary has all fields |
| `TestChatResponses` | - Tiredness triggers Pomodoro reminder<br>- Exam anxiety gets supportive response<br>- Self-doubt gets encouragement<br>- All Indian exam types handled |


### 2. API Integration Tests (`test_api.py`)

| Test Class | What It Validates |
|------------|-------------------|
| `TestAuthEndpoints` | - User registration<br>- Login & JWT token<br>- Duplicate username check<br>- Invalid credentials |
| `TestJournalEndpoints` | - ✅ Journal submission<br>- ❌ Empty journal handling<br>- 📄 Long text input (4000+ chars)<br>- Retrieving journals<br>- Unauthorized access |
| `TestMoodLogEndpoints` | - ✅ Mood log submission<br>- ❌ Invalid mood value<br>- ❌ Stress level out of range (1-10)<br>- Daily log creation<br>- Invalid sleep/study hours |
| `TestAIEndpoints` | - 🎯 Trigger detection<br>- 💡 Recommendation generation<br>- 📊 Dashboard summary<br>- 💬 Normal chat response<br>- 🚨 Safety response for extreme distress<br>- Empty/long chat messages |
| `TestIndianExamScenarios` | - 🇮🇳 All Indian exams (NEET, JEE, UPSC, GATE, BOARD)<br>- NEET-specific journal<br>- JEE-specific mood log<br>- UPSC-specific chat<br>- GATE-specific daily log |


## 🎯 Key Test Coverage

| Requirement | Tested In |
|-------------|-----------|
| Journal submission | `TestJournalEndpoints.test_create_journal_success` |
| Mood log submission | `TestMoodLogEndpoints.test_create_mood_log_success` |
| Trigger detection | `TestTriggerDetection`, `TestAIEndpoints.test_get_insights` |
| Recommendation generation | `TestRecommendationGeneration`, `TestAIEndpoints.test_get_insights` |
| Dashboard summary | `TestDashboardFunctions`, `TestAIEndpoints.test_get_dashboard` |
| Invalid input handling | Multiple tests (422 validation errors) |
| Long text handling | `TestJournalEndpoints.test_create_journal_long_content`, `TestAIEndpoints.test_chat_long_message` |
| Empty journal handling | `TestJournalEndpoints.test_create_journal_empty_content` |
| Safety response | `TestSafetyFunctions`, `TestAIEndpoints.test_chat_safety_concern` |
| Indian exam examples | `TestIndianExamScenarios` |


## 🛡️ Judging Parameter Coverage

### Code Quality
- Tests organized by functionality (services, API)
- Clear, readable test names
- Reusable fixtures in `conftest.py`

### Security
- Tests for invalid inputs (422 errors)
- Tests for harmful messages (safety response)
- Tests for unauthorized access (401 errors)

### Efficiency
- Tests rule-based analysis works
- No external API calls during testing
- Tests are fast and isolated

### Testing
- **40+ test cases** covering all features
- Unit tests for service functions
- API integration tests with TestClient
- Edge cases covered (empty, long text, invalid input)

### Accessibility
- Tests verify simple, clear output messages
- All test examples use student-friendly language

### Problem Alignment
- **Every test** uses exam stress scenarios
- All 5 Indian exams explicitly tested
- Test data reflects real student experiences
