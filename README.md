# CareerPilot AI

> **"From Career Confusion to Career Clarity."**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v24.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

An intelligent, full-stack career development platform built for college students, computer science undergraduates, and tech beginners. CareerPilot AI transforms career indecision into structured execution by diagnosing student skills, recommending targeted career trajectories, identifying exact skill gaps, generating 5-phase personalized learning roadmaps, and providing hands-on project blueprints with resume-ready bullet points.

## 🎥 Live Project Demo

**Watch the CareerPilot AI walkthrough:**

[Watch CareerPilot AI Demo](https://youtu.be/v0Ss9Vs8Ofg)

The video demonstrates the platform's dashboard, personalized career recommendations, skill gap analysis, learning roadmap, project blueprints, and AI career mentor.
---

## 1. Problem Statement

Millions of technology students and new graduates face **career paralysis**:
- Overwhelming choices between Web Development, Cloud, AI/ML, DevOps, Cybersecurity, and Data Science.
- Uncertainty about whether their academic coursework satisfies real-world industry benchmarks.
- Generic, non-actionable advice that fails to consider their current skill proficiencies and available weekly bandwidth.
- Lack of resume-grade portfolio projects that highlight concrete business impact rather than generic tutorial clones.

---

## 2. Solution Overview

**CareerPilot AI** functions as an autonomous, 24/7 personal career flight console:
1. **Student Onboarding**: Collects education level, degrees, specific technical skill proficiencies (`Beginner`, `Intermediate`, `Advanced`), target domains, and weekly hours.
2. **Career Recommendations**: Evaluates student profile attributes against industry benchmarks to recommend top 3–5 matched career tracks with explainable suitability scores.
3. **Skill Gap Analysis**: Compares existing student capabilities with industry benchmarks, categorizing proficiencies into **Strengths**, **Skills to Polish**, and **Missing Core Skills**.
4. **Personalized 5-Phase Roadmap**: Calibrates actionable milestones, estimated study hours, verified documentation links, and practical exercises across 5 structured phases.
5. **Practical Portfolio Projects**: Delivers Beginner, Intermediate, and Advanced project blueprints with problem statements, deliverables, and pre-formatted, impact-driven resume bullet points.
6. **Progress Tracking Dashboard**: Dynamically computes real-time **Career Readiness Scores** as milestones are checked off.
7. **AI Career Mentor (PilotBot)**: Context-aware conversational mentor grounded in the student's profile, chosen career, and readiness score.

---

## 3. Product Architecture

CareerPilot AI follows a clean, decoupled client-server architecture designed for high security (zero client-side API secret leakage) and offline resilience.

```
CareerPilot-AI/
├── client/                      # React 19 + Vite Frontend
│   ├── public/                  # Favicon and static assets
│   ├── src/
│   │   ├── assets/              # Icons and SVGs
│   │   ├── components/
│   │   │   ├── layout/          # Navbar and Sidebar
│   │   │   ├── dashboard/       # OverviewDashboard & Progress Charts
│   │   │   ├── onboarding/      # 4-Step Student Onboarding Wizard
│   │   │   ├── careers/         # CareerRecommendations Cards & Fit Scores
│   │   │   ├── skills/          # SkillGapAnalysis Matrix & Recharts
│   │   │   ├── roadmap/         # PersonalizedRoadmap 5-Phase Checklist
│   │   │   ├── projects/        # ProjectRecommendations & Resume Bullets
│   │   │   └── mentor/          # PilotBot Conversational Assistant
│   │   ├── context/             # Global CareerContext state & sync
│   │   ├── services/            # Typed API client connecting to backend
│   │   ├── styles/              # Tailwind CSS & glassmorphism theme
│   │   ├── utils/               # Safe localStorage persistence wrapper
│   │   ├── App.jsx              # Main view orchestrator
│   │   └── main.jsx             # React entrypoint
│   ├── .env.example
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── server/                      # Node.js + Express Backend
│   ├── src/
│   │   ├── config/              # Environment validation & constants
│   │   ├── controllers/         # Career, SkillGap, Roadmap, Chat controllers
│   │   ├── data/                # Grounding benchmarks for 12+ tech careers
│   │   ├── middleware/          # Helmet, CORS, input validators
│   │   ├── routes/              # Express API endpoints
│   │   ├── services/            # AIService (Gemini, Groq & fallback engine)
│   │   ├── utils/               # Heuristic scoring & gap analysis algorithms
│   │   └── app.js               # Express application entrypoint
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json                 # Monorepo root script runner
└── README.md
```

---

## 4. Key Features

| Feature | Description |
| :--- | :--- |
| **Intelligent Profiling** | Multi-step wizard capturing academic background, degree, tech interests, self-rated skills, and weekly study bandwidth. |
| **Suitability Scoring** | Heuristic matching algorithm computing fit percentages based on current proficiencies and interest alignment. |
| **Competency Gap Visualizer** | Interactive Recharts bar comparisons displaying student skill levels vs. industry benchmark requirements. |
| **Dynamic Readiness Score** | Role readiness score updates in real time as milestones are checked off and skills are leveled up. |
| **Actionable Roadmap** | 5 Phased stages (Foundation $\rightarrow$ Core $\rightarrow$ Advanced $\rightarrow$ Projects $\rightarrow$ Job Readiness) with verified free resources. |
| **Portfolio Blueprints** | 3 Practical projects per track complete with problem statements, architectures, and copyable resume bullets. |
| **PilotBot AI Mentor** | Contextual career counselor answering questions on interview preparation, resume tuning, and weekly study focus. |
| **Zero-Config Demo Mode** | Runs immediately out of the box with deterministic sample benchmarks even if no external API key is configured. |

---

## 5. Visual Design & Branding

- **Color Palette**:
  - Main Canvas: `#080C14` (Deep Space Navy)
  - Secondary Canvas: `#0D1527`
  - Cards & Panels: `#121D31` / `rgba(18, 29, 49, 0.7)` with subtle `1px solid rgba(255, 255, 255, 0.07)`
  - Electric Blue Accent: `#3B82F6` (Action primary)
  - Subtle Violet Accent: `#8B5CF6`
  - Cyan Accent: `#06B6D4` (Readiness highlights)
  - Typography: Plus Jakarta Sans & JetBrains Mono
- **Aesthetic**: Premium SaaS layout, glassmorphic cards, glowing borders, accessible contrast ratios, and responsive mobile sidebar drawer.

---

## 6. AI Integration & Dual-Engine Architecture

### Server-Side Only Secrets
API keys are strictly managed on the Express backend (`server/.env`). The frontend never receives or references external AI secrets.

### Supported Providers
1. **Google Gemini (Preferred)**: Uses `@google/genai` (SDK v3.6.1) targeting `gemini-2.5-flash` with structured JSON output and system instructions.
2. **Groq (Alternative)**: Uses OpenAI-compatible endpoints with `llama-3.3-70b-versatile` for sub-second inference.
3. **Deterministic Benchmark Engine (Demo Mode)**:
   - When no API key is provided, the platform **does not break** and **never outputs fake responses**.
   - It runs on a deterministic knowledge base of 12+ tech careers, computing explainable suitability scores, skill matrices, and structured mentor advice.
   - The UI displays a clear indicator badge: `Demo Mode: Benchmark Engine` vs `AI: GEMINI (gemini-2.5-flash)`.

---

## 7. API Endpoints

All endpoints are hosted under `/api`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns server health status, uptime, and active AI provider configuration. |
| `POST` | `/api/career/recommendations` | Analyzes student profile and returns top 3–5 matched career tracks. |
| `POST` | `/api/career/skill-gap` | Computes strengths, growth areas, missing skills, and readiness scores. |
| `POST` | `/api/career/roadmap` | Generates a 5-phase learning roadmap with estimated hours and resource links. |
| `POST` | `/api/career/projects` | Delivers 3 portfolio project briefs with copyable resume bullets. |
| `POST` | `/api/career/chat` | Conversational endpoint for PilotBot AI Mentor grounded in student profile. |

---

## 8. Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.x, v20.x, or v24.x recommended)
- npm (v9.x or higher)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/Deeppramanik-max/careerpilot-ai.git
cd careerpilot-ai
```

### 2. Install Dependencies
Install dependencies across the root, backend, and frontend with a single command:
```bash
npm run install:all
```
*(Alternatively: `npm install` in root, `cd server && npm install`, and `cd client && npm install`)*

### 3. Configure Environment Variables

**Backend (`server/.env`):**
```bash
cp server/.env.example server/.env
```
Edit `server/.env`:
```env
PORT=5000
NODE_ENV=development

# AI Provider: 'gemini' or 'groq'
AI_PROVIDER=gemini

# Google Gemini API Key (Optional for demo mode)
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash

# Groq API Key (Alternative)
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile

CLIENT_URL=http://localhost:5173
```

**Frontend (`client/.env`):**
```bash
cp client/.env.example client/.env
```
*(By default, Vite proxies `/api` directly to `http://localhost:5000`)*

---

## 9. Running the Application

### Start Both Frontend and Backend Concurrently
From the root directory:
```bash
npm run dev
```

This launches:
- **Client**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`
- **Health Check**: `http://localhost:5000/api/health`

### Run Services Individually (Optional)
```bash
# Terminal 1 - Server
npm run dev:server

# Terminal 2 - Client
npm run dev:client
```

---

## 10. Verification & Test Results

The full application was verified through automated end-to-end integration tests:
- **API Health**: Verified `GET /api/health` returns `200 OK` with provider status.
- **Recommendations Engine**: Tested with undergraduate student profiles; returns 4 ranked careers with explainable fit scores.
- **Skill Gap Matrix**: Benchmarked against `frontend-developer`, `backend-developer`, `fullstack-developer`, `ai-ml-engineer`, `cloud-engineer`, `cybersecurity-analyst`, and `data-analyst`.
- **Roadmap & Milestones**: Verified milestone toggle state updates dynamic Career Readiness scores.
- **Resume Bullets**: Tested clipboard copy interaction.
- **PilotBot Mentor**: Grounded context answers verified with personalized advice and error fallbacks.
- **Production Build**: `npm run build --prefix client` builds cleanly with 0 errors.

---

## 11. Screenshots Section

*(Screenshots can be captured directly from your local browser preview at `http://localhost:5173`)*

| Screen | Description |
| :--- | :--- |
| `screenshots/dashboard.png` | Overview console with Readiness gauge, trajectory chart, and next recommended action. |
| `screenshots/onboarding.png` | 4-step guided onboarding wizard with interactive skill matrix ratings. |
| `screenshots/recommendations.png` | Matched career cards displaying fit percentages, salary data, and market outlook. |
| `screenshots/skillgap.png` | Visual comparison bar chart comparing current proficiencies against target benchmarks. |
| `screenshots/roadmap.png` | 5-phase learning roadmap with interactive milestone completion checklists. |
| `screenshots/projects.png` | Portfolio project blueprints with copyable action-context-impact resume bullets. |
| `screenshots/pilotbot.png` | PilotBot AI Mentor answering technical interview questions and study strategies. |

---

## 12. Future Improvements

- **Supabase Integration**: Seamlessly sync student profiles and roadmap checklists to PostgreSQL with user authentication (OAuth / Email).
- **GitHub Integration**: Automatically inspect student GitHub repositories to auto-detect skills and code quality.
- **Mock Technical Interviews**: Audio/text voice simulator for interactive behavioral and coding interviews.
- **Resume PDF Analyzer**: Upload an existing resume PDF to auto-populate the onboarding wizard.

---

## 13. Developer Credits

Developed with passion by **Deep Pramanik** for the AI-Powered Career Development Platform Hackathon.

- **GitHub Repository**: [https://github.com/Deeppramanik-max/careerpilot-ai](https://github.com/Deeppramanik-max/careerpilot-ai)
- **Tagline**: *"From Career Confusion to Career Clarity."*


[def]: https://youtu.be/v0Ss9Vs8Ofg