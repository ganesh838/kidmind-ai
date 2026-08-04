# KidMind AI — AI-Powered Child Learning Assistant Platform

KidMind AI is a production-ready, highly interactive EdTech platform built for Students, Parents, Teachers, and School Admins. It integrates AI-powered personalized tutoring, handwriting OCR scanners, interactive study planners, dynamic quizzes, and robust gamification engines (streaks, XP, 25+ badges collections) in a safe, child-filtered ecosystem.

---

## Key Tech Stack Features

* **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, shacdn-styled custom layouts, Zustand.
* **Backend**: Firebase Auth, Firestore Database, Firebase Storage.
* **AI Layer**: Anthropic Claude 3.5 Sonnet, OpenAI GPT-4o, Google Gemini 1.5, Groq (Llama 3).
* **Additional Services**: Tesseract.js (browser handwriting OCR), Web Speech Synthesis (read-aloud), Canvas-Confetti (celebratory unlocks).

---

## Getting Started

Follow these instructions to run the project locally on your system:

### 1. Prerequisite Installations

Ensure you have Node.js (version 26+ is installed in the active environment) and npm active:
```bash
node --version
npm --version
```

### 2. Set Up Environment Variables

Rename `.env.example` to `.env.local` and configure your API credentials:
```bash
# Firebase Client Credentials
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# AI API Keys
ANTHROPIC_API_KEY=your_anthropic_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key_here
GROQ_API_KEY=your_groq_api_key_here
```

*Note: Fully featured local mocks are integrated! If `.env.local` keys are missing or empty, KidMind AI will gracefully launch its simulated model engines, allowing 100% offline functionality and seamless testing.*

### 3. Run Development Server

To start the local Next.js development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the beautiful EdTech startup experience!
http://192.168.43.254:3000.

---

## Database Schemas & Collections

* `/users/{userId}`: Accounts metadata, roles configurations.
* `/studentProfiles/{userId}`: Grade, school boards, streaks, badges earned, active milestones logs.
* `/conversations/{userId}/messages/{messageId}`: Historical chat messages grouped per subject.
* `/homeworkUploads/{userId}/submissions/{subId}`: Base64 scanned worksheets, OCR transcript, solved step-by-steps.
* `/studyPlanner/{userId}/tasks/{taskId}`: Planner checklists, time slots, completion values.
* `/quizSessions/{userId}/sessions/{sessionId}`: Quiz accuracy percentage logs, elapsed timers.

---

## Child Safety System

All user queries and AI outputs run through a server-side safety interceptor (`lib/ai/safetyFilter.ts`) that:
1. Evaluates texts against strict regex filters for profanity, self-harm, mature content, or cyberbullying.
2. If triggered, blocks the query and returns a gentle, positive redirect response steering students back to cool school topics (Math, Science, Space).
3. Strips markdown bolding and emojis dynamically to read clean text through browser speakers.
