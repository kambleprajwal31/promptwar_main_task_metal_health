# Mental Wellness Tracker - Frontend

This is the React + Tailwind CSS frontend for the Mental Wellness Tracker for Indian exam aspirants.

## Setup Instructions

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Start the backend server**:
   Follow the backend README to start the FastAPI server on `http://localhost:8000`

3. **Start the frontend**:
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`

## Tech Stack

- React 18
- React Router DOM 6
- Tailwind CSS
- Axios (for API calls)

## Features

- Landing page with exam quick select
- User registration and login
- Dashboard with stats and quick actions
- Daily journal entry
- Mood and stress tracker
- Daily activity log
- AI wellness companion chat (with safety features)
- Personalized recommendations
- Support system page with helplines
- Habit alternative suggestions

## API Integration

The frontend connects to the backend at `http://localhost:8000` using Axios with automatic JWT token handling.
