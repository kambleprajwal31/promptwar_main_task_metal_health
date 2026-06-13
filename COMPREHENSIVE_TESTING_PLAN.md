# 🧪 Comprehensive Testing Plan - Mental Wellness Tracker

## 1. Test Strategy

### 1.1 Testing Scope
- **Backend**: FastAPI endpoints, service layer, database models
- **Frontend**: React components, UI flows, accessibility
- **AI**: Trigger detection, recommendation system, safety handling
- **Scenarios**: Indian exam aspirants (NEET, JEE, UPSC, GATE, BOARD)

### 1.2 Testing Types
1. Backend Unit Testing
2. Backend API Testing
3. Frontend Component Testing
4. UI Click Testing
5. Accessibility Testing
6. Security Testing
7. Edge Case Testing
8. Student Scenario Testing
9. Recommendation Accuracy Testing
10. Demo Readiness Testing

---

## 2. Test Cases Table

| ID | Test Case | Category | Priority | Status |
|----|-----------|----------|----------|--------|
| TC-001 | Register new user (NEET aspirant) | Auth | High | ✅ |
| TC-002 | Login with valid credentials | Auth | High | ✅ |
| TC-003 | Login with invalid credentials | Auth | High | ✅ |
| TC-004 | Register existing username fails | Auth | High | ✅ |
| TC-005 | Create journal entry | Journal | High | ✅ |
| TC-006 | Create empty journal (should fail) | Journal | High | ✅ |
| TC-007 | Create very long journal | Journal | Medium | ✅ |
| TC-008 | Retrieve list of journals | Journal | High | ✅ |
| TC-009 | Create mood log (stressed) | Mood | High | ✅ |
| TC-010 | Create mood log (invalid mood) | Mood | Medium | ✅ |
| TC-011 | Create daily log (NEET scenario) | Mood | High | ✅ |
| TC-012 | Detect burnout trigger | AI | High | ✅ |
| TC-013 | Detect exam anxiety trigger | AI | High | ✅ |
| TC-014 | Detect self-doubt trigger | AI | High | ✅ |
| TC-015 | Detect distraction trigger | AI | High | ✅ |
| TC-016 | Detect sleep issue trigger | AI | High | ✅ |
| TC-017 | Detect food craving trigger | AI | Medium | ✅ |
| TC-018 | Generate Pomodoro recommendation | AI | High | ✅ |
| TC-019 | Generate sleep recommendation | AI | High | ✅ |
| TC-020 | Generate fun time recommendation | AI | Medium | ✅ |
| TC-021 | Generate healthy snack recommendation | AI | Medium | ✅ |
| TC-022 | Chat with AI companion | AI | High | ✅ |
| TC-023 | Chat with safety concern message | AI | Critical | ✅ |
| TC-024 | Get dashboard summary | Dashboard | High | ✅ |
| TC-025 | Calculate streak days | Dashboard | Medium | ✅ |
| TC-026 | NEET burnout scenario | Student Scenario | High | ✅ |
| TC-027 | JEE social media distraction scenario | Student Scenario | High | ✅ |
| TC-028 | UPSC self-doubt scenario | Student Scenario | High | ✅ |
| TC-029 | Board exam poor sleep scenario | Student Scenario | Medium | ✅ |
| TC-030 | Health snack craving scenario | Student Scenario | Medium | ✅ |

---

## 3. Bug Priority System

| Priority | Description | Response Time |
|----------|-------------|---------------|
| P0 (Critical) | Safety issues, app crashes, broken login | Fix immediately |
| P1 (High) | Key features not working, accessibility failures | Fix within 4 hours |
| P2 (Medium) | Minor UI issues, non-critical bugs | Fix within 24 hours |
| P3 (Low) | Cosmetic issues, typos | Fix before final demo |

---

## 4. Accessibility Checklist

### Before Demo
- [ ] All images have alt text
- [ ] All interactive elements are keyboard navigable
- [ ] Focus states are clearly visible
- [ ] Color contrast ratio meets WCAG AA (4.5:1)
- [ ] All form fields have visible labels
- [ ] Error messages are clear and associated with fields
- [ ] Semantic HTML is used
- [ ] ARIA labels are present for complex elements
- [ ] Text is resizable to 200% without breaking layout

---

## 5. Demo Readiness Checklist

- [ ] Landing page loads without errors
- [ ] Exam quick select buttons work
- [ ] Registration works for all exam types
- [ ] Login works correctly
- [ ] Dashboard shows all sections
- [ ] Mood can be logged
- [ ] Journal can be saved
- [ ] AI chat responds appropriately
- [ ] Safety concern triggers correct response
- [ ] Emergency banner is visible on all pages
- [ ] All buttons are clickable
- [ ] Forms submit without errors
- [ ] Mobile view looks good
- [ ] All links work

---

## 6. Student Scenario Test Details

### Scenario 1: NEET Student Burnout
**Input:**
- Mood: "stressed"
- Stress: 9/10
- Journal: "I've been studying 14 hours a day for NEET. Tired, exhausted, drained. I can't focus anymore."

**Expected:**
- Burnout trigger detected
- Pomodoro recommendation
- Environment change recommendation
- Guilt-free fun time recommendation

### Scenario 2: JEE Student Distracted by Social Media
**Input:**
- Mood: "anxious"
- Stress: 7/10
- Journal: "I keep getting distracted by Instagram and YouTube while studying for JEE. Can't focus at all."

**Expected:**
- Distraction trigger detected
- Phone away recommendation
- Website blocker suggestion

### Scenario 3: UPSC Student Self-Doubt
**Input:**
- Mood: "sad"
- Stress: 8/10
- Journal: "I feel stupid and not good enough for UPSC. Everyone else is doing better."

**Expected:**
- Self-doubt trigger detected
- Social comparison trigger detected
- Support system recommendation

### Scenario 4: Board Exam Student Poor Sleep
**Input:**
- Mood: "tired"
- Stress: 6/10
- Daily log: Sleep hours: 4, Sleep quality: 2

**Expected:**
- Sleep issue trigger detected
- Fixed sleep schedule recommendation

---

## 7. How to Run Tests

### Backend Tests
```bash
cd backend
python -m pytest -v
```

### Frontend Tests (coming soon)
```bash
cd frontend
npm test
```
