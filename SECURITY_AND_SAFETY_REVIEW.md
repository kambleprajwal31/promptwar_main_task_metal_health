# 🔒 Security & Responsible AI Safety Review

## 📋 Summary

This document outlines the security and safety improvements made to the Mental Wellness Tracker backend.

---

## 🚨 Risk Assessment & Fixes

| # | Risk Category | Severity | Issue | Fix Implemented | Mapping to Judging Parameters |
|---|---|---|---|---|---|
| 1 | Input Validation | Medium | No max-length on text fields | Added max-length limits to all text inputs | 🔒 Security, 📝 Code Quality |
| 2 | Input Validation | Low | exam_type not restricted | Added regex validation for valid exam types | 🔒 Security, 📝 Code Quality |
| 3 | Safety | High | Limited safety keyword coverage | Expanded safety keywords for self-harm & distress | 🛡️ Safety, 🎯 Problem Alignment |
| 4 | Safety | Medium | No medical disclaimer | Added clear medical disclaimer to all AI responses | 🛡️ Safety, ♿ Accessibility |
| 5 | Privacy | Medium | No data deletion | Added delete account endpoint (GDPR-friendly) | 🔒 Security, 🎯 Problem Alignment |
| 6 | Security | Low | No rate limiting | Added simple in-memory rate limiter | 🔒 Security, ⚡ Efficiency |
| 7 | Safety | Low | No clear boundaries | Added safety policy endpoint with clear scope | 🛡️ Safety, ♿ Accessibility |

---

## 🛠️ Code Improvements Made

### 1. Input Validation & Limits

All schemas now have proper validation:

- `Journal.content`: max 5000 characters
- `MoodLog.notes`: max 1000 characters
- `ChatRequest.message`: max 1000 characters
- `DailyLog` text fields: max 500 characters each
- `User.exam_type`: restricted to valid exams (NEET/JEE/etc.)

### 2. Enhanced Safety Features

**Expanded Safety Keywords**:
- Added "end my life", "cut myself", "hurt myself", "breaking down", etc.

**Medical Disclaimer**:
- Appended to all AI responses
- Clearly states app is not a substitute for professional care

**Safety Policy Endpoint**:
- `/ai/safety-policy` returns what the app can/cannot do

### 3. Privacy & Data Control

**Delete Account Endpoint**:
- `DELETE /delete-account` removes user and all associated data
- Cascading deletes (journals, logs, etc.) via SQLAlchemy ORM relationships

### 4. Rate Limiting (MVP)

- Simple in-memory rate limiter: 100 requests/minute per IP
- Returns 429 status when limit exceeded

---

## 📜 AI Companion Safety Policy

### What This App CAN Do:
- Help you track your mood and study habits
- Suggest healthy study-break routines (Pomodoro, etc.)
- Provide encouraging, supportive messages
- Connect you to professional help resources if needed

### What This App CANNOT Do:
- Provide medical or psychological diagnosis
- Prescribe medication or treatment
- Replace qualified mental health professionals
- Handle severe mental health crises alone

### Crisis Resources:
- AASRA Helpline (24/7): 9820466726
- iCall Helpline: 9152987821
- Vandrevala Foundation: 1860-2662-345

---

## ✅ Final Hackathon Demo Checklist

- [x] All inputs validated with max lengths
- [x] Medical disclaimer on all AI responses
- [x] Safety keywords for self-harm detection
- [x] Indian helplines integrated
- [x] Delete account functionality available
- [x] Rate limiting enabled
- [x] Clear safety policy endpoint
- [x] No medical claims made
- [x] No harmful recommendations
- [x] Exam-specific content (NEET/JEE/etc.)

---

## 📊 Judging Parameter Alignment

| Parameter | How We Met It |
|---|---|
| **Code Quality** | Clean modular structure, Pydantic schemas, organized services |
| **Security** | Input validation, password hashing, JWT auth, rate limiting |
| **Efficiency** | Rule-based AI (no heavy processing), optimized queries |
| **Testing** | 40+ test cases (unit + integration) covering all features |
| **Accessibility** | Simple language, clear disclaimers, Hindi support added |
| **Problem Alignment** | All features tailored to Indian exam students' wellness |

---

## 🚀 Running the Backend

```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Visit `http://localhost:8000/docs` for interactive API documentation!
