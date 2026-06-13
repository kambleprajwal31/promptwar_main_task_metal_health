# 🔒 Security & Responsible AI Safety Review

## 📋 Risk Assessment

| # | Risk Category | Severity | Issue |
|---|---------------|----------|-------|
| 1 | Input Validation | Medium | No max-length on journal content or chat messages |
| 2 | Input Validation | Low | `exam_type` not restricted to valid enum values |
| 3 | Safety | High | Limited safety keyword coverage; misses variations |
| 4 | Safety | Medium | No medical disclaimer; could be mistaken for professional help |
| 5 | Privacy | Medium | No data retention policy or delete user data functionality |
| 6 | Security | Low | No rate limiting for API endpoints |
| 7 | Safety | Low | No clear boundaries about what the AI can/cannot do |


## 🛠️ Fixes & Code Improvements

Let's implement the fixes:
