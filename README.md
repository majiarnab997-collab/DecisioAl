# DecisioAI — AI-Powered Decision Intelligence Platform

> **"Make Better Decisions with Intelligence, Not Guesswork."**
> DecisioAI is a full-stack, production-ready Decision Intelligence platform combining deterministic multi-criteria mathematical scoring, automated risk modeling, sensitivity/what-if simulation, and explainable Google Gemini AI analysis.

---

## Table of Contents

1. [Problem Statement & Solution](#1-problem-statement--solution)
2. [Primary Use Case](#2-primary-use-case)
3. [Architecture & System Flow](#3-architecture--system-flow)
4. [Folder Structure](#4-folder-structure)
5. [Tech Stack](#5-tech-stack)
6. [Core Mathematical & AI Engines](#6-core-mathematical--ai-engines)
7. [Getting Started (Local Development)](#7-getting-started-local-development)
8. [Environment Variables Reference](#8-environment-variables-reference)
9. [Database Setup & Seeding](#9-database-setup--seeding)
10. [Production Deployment Guide](#10-production-deployment-guide)
11. [3-Minute Hackathon Demo Script](#11-3-minute-hackathon-demo-script)
12. [API Reference](#12-api-reference)
13. [Security & Ownership Verification](#13-security--ownership-verification)

---

## 1. Problem Statement & Solution

### The Problem
When faced with high-stakes, multi-faceted choices (such as choosing a university, evaluating software architectures, selecting job offers, or allocating capital), humans suffer from:
* **Cognitive Biases & Overwhelm**: Focusing on a single emotional factor (e.g. brand prestige) while ignoring hidden trade-offs like tuition debt or living costs.
* **Unexplainable AI Hallucinations**: Prompting generic chatbots produces black-box answers without verified mathematical foundations.
* **Rigid Static Decisions**: Inability to test "what-if" scenarios when personal priorities shift.

### The DecisioAI Solution
DecisioAI establishes a robust pipeline:
$$\textbf{Data Matrix} \longrightarrow \textbf{Deterministic Scoring (SAW)} \longrightarrow \textbf{Automated Risk Matrix} \longrightarrow \textbf{Explainable AI (Gemini 3.7)} \longrightarrow \textbf{What-If Simulation}$$

* **Deterministic Mathematical Engine**: Calculates normalized scores $(0-100)$ using verified Simple Additive Weighting (SAW).
* **Automated Risk Engine**: Flags single-factor dominance, high cost exposure, and ranking fragility.
* **Google Gemini AI Analyst**: Acts as an executive decision science advisor to explain **WHY** an option won, detail trade-offs, and suggest conditions under which runner-up options become viable.

---

## 2. Primary Use Case

### "Choosing the Best College for CSE"
The flagship demonstration evaluates top computer science universities:
* **Alternatives**: Stanford University, UC Berkeley, Carnegie Mellon University, University of Washington, MIT.
* **Criteria & Weights**:
  1. *Placement & Career Outcomes* (20%, Higher is Better)
  2. *Annual Tuition & Fees* (15%, Lower is Better)
  3. *Curriculum & Faculty Depth* (15%, Higher is Better)
  4. *Tech Hub Proximity & Livability* (10%, Higher is Better)
  5. *Global Academic Reputation* (10%, Higher is Better)
  6. *Internship & Co-Op Opportunities* (10%, Higher is Better)
  7. *AI/ML Specialized Labs* (10%, Higher is Better)
  8. *Campus Facilities & Compute* (10%, Higher is Better)

*(Note: DecisioAI is generic and dynamically supports Laptop Selection, Job Offers, Hardware Stack, Real Estate, and Business Investments).*

---

## 3. Architecture & System Flow

```
                                DECISIOAI
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          │                         │                         │
      FRONTEND                   BACKEND                   DATABASE
   (React + Vite)             (Express API)            (MongoDB Mongoose)
          │                         │                         │
    Tailwind CSS              Auth & JWT Middleware     User Schema & Model
    Recharts                  Zod Validation            Decision Schema & Model
    Lucide React              Scoring Engine (Math)     Database Connection Config
    Axios API Services        Risk Analysis Engine      Seed Demo Data Script
    Responsive White Theme    What-If Stability Engine
          │                   Gemini 3.7 Flash AI Service
          │                         │
          └─────── REST API ────────┤
                                    │
                              Google Gemini AI
```

---

## 4. Folder Structure

The project enforces clean separation across three major directories:

```text
decisio-ai/
│
├── frontend/                     # React Single Page Application (SPA)
│   ├── public/                   # Static assets and favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/           # Navbar, Footer, Button, Input, Modal, Badges
│   │   │   └── decision/         # ScoreChart, DecisionMatrix, AIRecommendation, WhatIfPanel, RiskCard
│   │   ├── context/              # AuthContext (JWT session), ToastContext
│   │   ├── pages/                # Landing, Login, Register, Dashboard, NewDecision, Analysis, Analytics, Profile
│   │   ├── services/             # Axios API client, authService, decisionService, analyticsService
│   │   ├── App.jsx               # React Router configuration
│   │   ├── main.jsx              # DOM entrypoint
│   │   └── index.css             # Tailwind CSS & custom styling
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
│
├── backend/                      # Node.js Express REST API
│   ├── src/
│   │   ├── config/               # Environment config (env.js)
│   │   ├── controllers/          # authController, decisionController, analyticsController
│   │   ├── middleware/           # authMiddleware (JWT protect), errorMiddleware
│   │   ├── routes/               # authRoutes, decisionRoutes, analyticsRoutes, index.js
│   │   ├── services/             # scoringService, riskService, whatIfService, aiService, analyticsService
│   │   ├── validators/           # Zod schemas (authValidator, decisionValidator)
│   │   └── server.js             # Express startup and CORS configuration
│   ├── package.json
│   └── .env.example
│
├── database/                     # Dedicated Database Application Layer
│   ├── config/
│   │   └── database.js           # Mongoose connection manager with reconnection logic
│   ├── models/
│   │   ├── User.js               # User model with bcrypt pre-save password hash
│   │   └── Decision.js           # Decision model with sub-schemas and user indexing
│   ├── schemas/
│   │   ├── userSchema.js         # User schema definition
│   │   └── decisionSchema.js     # Decision schema (alternatives, criteria, scores, AI insights)
│   ├── seed/
│   │   └── seedDemoData.js       # Seeds demo user & "Best College for CSE" decision
│   └── README.md                 # Database setup and schema documentation
│
├── package.json                  # Monorepo root scripts
├── .gitignore                    # Git ignore configuration
├── .env.example                  # Root environment template
└── README.md                     # Master documentation
```

---

## 5. Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18 / 19 | Declarative user interface |
| **Build Tool** | Vite | Lightning-fast HMR and bundling |
| **Styling** | Tailwind CSS | Modern white/light SaaS aesthetic |
| **Routing** | React Router v6 | Client-side routing and protected routes |
| **Charts** | Recharts | Interactive SVG bar charts, radar, and trend lines |
| **Icons** | Lucide React | Clean, modern iconography |
| **HTTP Client** | Axios | Request interceptors and JWT authorization |
| **Backend** | Node.js & Express | High-throughput REST API |
| **Validation** | Zod | Strict schema validation for requests and weights |
| **Authentication**| JWT & bcryptjs | Token-based auth & salted password hashing |
| **Database** | MongoDB & Mongoose | Document database with relational index constraints |
| **AI Engine** | Google Gemini API (`@google/genai`) | Structured decision reasoning & explainability |

---

## 6. Core Mathematical & AI Engines

### 1. Deterministic Multi-Criteria Scoring (`scoringService.js`)
* **Higher is Better**: $\text{Normalized} = \frac{\text{Value} - \text{Min}}{\text{Max} - \text{Min}}$
* **Lower is Better**: $\text{Normalized} = \frac{\text{Max} - \text{Value}}{\text{Max} - \text{Min}}$
* **Edge Case Safety**: If $\text{Max} == \text{Min}$, normalization safely defaults to $1.0$ ($100\%$) so equal options are never penalized.
* **Weighted Aggregate**: $\text{Overall Score} = \sum (\text{Normalized}_i \times \text{Weight}_i)$

### 2. Automated Risk Engine (`riskService.js`)
Identifies mathematical vulnerabilities in the decision profile:
* **Narrow Margin Risk**: Margin between #1 and #2 is $< 3.0$ points.
* **Critical Criterion Deficit**: Alternative scores $< 40\%$ in a criterion weighted $\ge 15\%$.
* **High Cost Penalty**: Alternative sits at the worst end of a "lower is better" dimension.
* **Single-Factor Dominance**: $> 40\%$ of an option's score comes from a single criterion.

### 3. Sensitivity & Decision Stability Engine (`whatIfService.js`)
* Perturbs weights across all criteria dimensions ($\pm 10\%, \pm 20\%, \pm 30\%$) and measures ranking volatility.
* Computes **Decision Stability %** (e.g. $86\%$ Stable).

### 4. Gemini 3.7 AI Analyst (`aiService.js`)
* Ingests structured criteria, deterministic rankings, and risk items into an executive decision science prompt.
* Outputs strict JSON: summary, analytical reasoning, strengths, weaknesses, risks, trade-offs, confidence score, and sensitivity triggers.

---

## 7. Getting Started (Local Development)

### Prerequisites
* **Node.js** (v18 or higher)
* **npm** or **yarn**
* **MongoDB** (Atlas connection string or local MongoDB)
* **Google Gemini API Key** (from [Google AI Studio](https://aistudio.google.com/))

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/decisio-ai.git
cd decisio-ai
```

### 2. Install Dependencies
Install all packages across root, backend, and frontend:
```bash
npm run install:all
```
*(Or manually run `npm install` inside `backend/` and `frontend/`).*

### 3. Configure Environment Variables
Create `.env` inside `backend/` (or root):
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/decisioai?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters_long
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_URL=http://localhost:5173
```

### 4. Seed Demo Data (Optional but Recommended)
Populate the database with the demo user (`demo@decisioai.com` / `Password123!`) and the "Choosing the Best College for CSE" decision:
```bash
npm run seed
```

### 5. Start Development Servers
In two separate terminals:

**Terminal 1 (Backend):**
```bash
npm run backend:dev
```
*Backend runs at `http://localhost:5000` with health check at `http://localhost:5000/api/health`.*

**Terminal 2 (Frontend):**
```bash
npm run frontend:dev
```
*Frontend runs at `http://localhost:5173`.*

---

## 8. Environment Variables Reference

### Backend (`backend/.env`)
| Variable | Required | Description | Example |
| :--- | :--- | :--- | :--- |
| `PORT` | No | Port for Express API | `5000` |
| `NODE_ENV` | Yes | Environment mode | `development` / `production` |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Yes | Secret key for signing JWT tokens | `32+ char random string` |
| `GEMINI_API_KEY` | Yes | API key from Google AI Studio | `AIzaSy...` |
| `CLIENT_URL` | Yes | Allowed CORS origin | `http://localhost:5173` |

### Frontend (`frontend/.env`)
| Variable | Required | Description | Example |
| :--- | :--- | :--- | :--- |
| `VITE_API_URL` | No in Dev | Backend API URL (leave empty in dev for Vite proxy) | `https://api.yourdomain.com/api` |

---

## 9. Database Setup & Seeding

The database layer is contained in `database/`.

```bash
# Run seed script
node database/seed/seedDemoData.js
```

Seeded credentials for immediate testing:
* **Email**: `demo@decisioai.com`
* **Password**: `Password123!`

---

## 10. Production Deployment Guide

### A. Database Deployment (MongoDB Atlas)
1. Log into [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free M0 cluster.
3. In **Database Access**, create a user with read/write privileges.
4. In **Network Access**, add `0.0.0.0/0` (allow all traffic for serverless backends) or whitelist your server IP.
5. Copy your connection string into `MONGODB_URI`.

### B. Backend Deployment (Render / Railway)
1. Create a new Web Service on [Render](https://render.com) or [Railway](https://railway.app).
2. Set Root Directory to `backend/`.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Add Environment Variables:
   * `NODE_ENV` = `production`
   * `MONGODB_URI` = `mongodb+srv://...`
   * `JWT_SECRET` = `your_strong_secret`
   * `GEMINI_API_KEY` = `your_gemini_api_key`
   * `CLIENT_URL` = `https://your-frontend.vercel.app`

### C. Frontend Deployment (Vercel)
1. Import repository on [Vercel](https://vercel.com).
2. Set Root Directory to `frontend`.
3. Framework Preset: **Vite**.
4. Add Environment Variable:
   * `VITE_API_URL` = `https://your-backend.onrender.com/api`
5. Deploy.

---

## 11. 3-Minute Hackathon Demo Script

1. **Landing Page (`/`)**:
   - Showcase the modern, clean white SaaS aesthetic.
   - Explain the 4-step pipeline: Structured Data Matrix $\to$ Deterministic Math $\to$ Risk Modeling $\to$ Gemini AI.
2. **Authentication (`/login`)**:
   - Click **"Fill Demo Credentials (1-Click)"** and sign in instantly.
3. **Dashboard (`/dashboard`)**:
   - View aggregate metrics: Total Decisions, AI Analyses, Average Score, Confidence.
   - View recent decisions and launch the primary demo.
4. **Analysis Hub (`/decisions/:id/analysis`)**:
   - **AI Recommendation Hero**: Highlight Stanford University (#1, 91.8 pts, 92% Confidence).
   - **Score Chart**: Inspect the Recharts bar chart showing point margins against UC Berkeley and CMU.
   - **Explainable AI**: Show the structured tabs: *Why This Option?*, *Key Strengths*, *Weaknesses*, *Trade-offs*.
   - **Automated Risk Matrix**: Highlight critical flags (e.g. High Tuition Cost exposure on Stanford/MIT).
   - **What-If Sensitivity Simulator**: Drag the *Tuition & Fees* slider from $15\%$ to $30\%$ to demonstrate a **live ranking inversion** where UC Berkeley becomes #1.
5. **New Decision Wizard (`/decisions/new`)**:
   - Demonstrate the 4-step wizard with live 100% weight validation and auto-balance.

---

## 12. API Reference

### Authentication
* `POST /api/auth/register` — Register a new account
* `POST /api/auth/login` — Sign in and receive JWT token
* `GET  /api/auth/me` — Get authenticated user details
* `PUT  /api/auth/profile` — Update user profile name

### Decisions
* `GET    /api/decisions` — List decisions (with search, category filter, sorting)
* `POST   /api/decisions` — Create decision and run deterministic calculation
* `GET    /api/decisions/:id` — Retrieve decision by ID (with ownership check)
* `PUT    /api/decisions/:id` — Update decision parameters
* `DELETE /api/decisions/:id` — Delete decision
* `POST   /api/decisions/:id/calculate` — Refresh scoring and risk engines
* `POST   /api/decisions/:id/analyze` — Trigger Google Gemini AI analysis
* `POST   /api/decisions/:id/what-if` — Run weight sensitivity simulation

### Analytics
* `GET /api/analytics` — Aggregate statistics and category distributions

---

## 13. Security & Ownership Verification

* **Data Isolation**: Every decision model is strictly checked against the authenticated user (`decision.userId.toString() === req.user._id.toString()`). Cross-user access is blocked with HTTP 403.
* **No Frontend Secrets**: The Gemini API key and MongoDB URI remain strictly on the backend.
* **Input Validation**: All requests are validated against Zod schemas before database execution.

---

## License
MIT License. Built for the Decision Intelligence Challenge.
