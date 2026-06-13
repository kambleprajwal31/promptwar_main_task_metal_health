# Product Scope Document
## Generative AI Mental Wellness Tracker for Indian Exam Aspirants

---

## 1. Problem Statement
Indian exam aspirants (NEET, JEE, CUET, CAT, GATE, UPSC, and board exams) face intense academic pressure leading to:
- Chronic stress and burnout
- Poor sleep and irregular routines
- Unhealthy coping mechanisms (social media binging, junk food cravings)
- Lack of structured study-break balance
- Isolation and guilt about taking time off
- No personalized insights into their emotional and mental health patterns

This solution addresses these pain points with a structured, AI-powered wellness tracking system designed specifically for Indian exam culture.

---

## 2. Target Users
Primary: Indian students aged 14-28 preparing for competitive/board exams
Secondary: Parents, mentors, and counselors supporting exam aspirants

---

## 3. Core Features

### A. Daily Journaling & Logging
- Structured daily journal with guided prompts
- Mood tracking (visual scales + text notes)
- Stress level monitoring (1-10 scale)
- Sleep tracking (duration, quality)
- Study hours logging with distraction tracking
- Physical activity & environment change tracking

### B. AI-Powered Analytics
- Hidden stress trigger detection
- Emotional pattern visualization (heatmaps, trends)
- Personalized insights and recommendations

### C. Structured Wellness Framework
- Pomodoro timer (50 min study + 10 min break)
- Guilt-free fun time scheduler with strict ending time
- Environment change suggestions (terrace, park, sunlight, walking revision)
- Cravings & triggers manager (phone away, app blockers, fixed sleep schedule)

### D. Conversational AI Companion
- Motivational encouragement
- Personalized coping strategies
- 24/7 emotional support
- Context-aware responses based on logged data

### E. Support System Integration
- Reminders to connect with parents/mentors/friends
- Safe space to share updates with support network

---

## 4. User Journey
1. **Onboarding**: User signs up, selects exam type, sets goals and routines
2. **Daily Check-In**: Logs mood, stress, sleep, study hours, and distractions
3. **Journaling**: Writes daily journal with guided prompts
4. **Structured Study**: Uses Pomodoro timer with environment change reminders
5. **AI Insights**: Receives personalized insights and coping strategies
6. **AI Companion**: Interacts with conversational AI for motivation and support
7. **Weekly Review**: Gets summary of patterns and progress

---

## 5. Backend-First Development Roadmap

### Phase 1: Core Backend & Data Layer (Weeks 1-2)
- Set up project structure and tech stack
- Implement user authentication and authorization
- Design and implement database schema (users, journals, logs, insights)
- Build CRUD APIs for all data models
- Implement data validation and error handling

### Phase 2: AI & Analytics Engine (Weeks 3-4)
- Integrate Generative AI API for insights and companion
- Implement pattern detection algorithms
- Build analytics engine for stress triggers and emotional patterns
- Create personalized recommendation system

### Phase 3: Core Features Implementation (Weeks 5-6)
- Build Pomodoro timer backend logic
- Implement cravings & triggers manager
- Add support system integration features
- Build daily check-in and journaling APIs

### Phase 4: Frontend Integration & MVP (Weeks 7-8)
- Build frontend components (if needed)
- Integrate frontend with backend APIs
- End-to-end testing
- MVP deployment

---

## 6. Judging Parameters Coverage

### High Impact: Code Quality
- Follow clean code principles and design patterns
- Comprehensive documentation
- Consistent coding style and conventions
- Modular and maintainable architecture
- Code reviews and static analysis tools

### Medium Impact: Security
- Secure authentication (JWT, password hashing)
- Data encryption (at rest and in transit)
- Input validation and sanitization
- Role-based access control
- Regular security audits

### Medium Impact: Efficiency
- Optimized database queries
- Caching strategies
- Asynchronous processing for AI operations
- Scalable architecture
- Performance monitoring

### Low Impact: Testing
- Unit tests for core business logic
- Integration tests for APIs
- End-to-end tests for critical flows
- Test automation setup

### Low Impact: Accessibility
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode
- Responsive design for all devices

### High Impact: Problem Statement Alignment
- All features directly address exam aspirant pain points
- Built specifically for Indian exam culture
- Includes all required wellness framework elements

---

## 7. MVP vs Future Scope

### MVP (Minimum Viable Product)
- User authentication and profiles
- Daily mood, stress, sleep, and study logging
- Basic journaling
- Pomodoro timer (50/10)
- Simple AI-generated insights
- Basic conversational AI companion
- Environment change reminders
- Cravings & triggers tracker

### Future Scope
- Advanced AI analytics and pattern detection
- Integration with wearable devices (sleep tracking)
- Parent/mentor dashboard
- Community features (study groups, peer support)
- App blocker integration
- Customizable Pomodoro intervals
- Progress badges and gamification
- Multilingual support (Indian regional languages)
- Professional counselor matching
