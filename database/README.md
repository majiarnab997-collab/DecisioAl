# DecisioAI — Database Layer (`database/`)

The `database/` directory contains all MongoDB schemas, Mongoose models, database connection lifecycle handlers, and database seeding scripts for the DecisioAI platform.

## Architecture

```
database/
├── config/
│   └── database.js         # Mongoose connection manager with reconnection logic
├── models/
│   ├── User.js             # User Mongoose model with bcrypt methods
│   └── Decision.js         # Decision Mongoose model with sub-schemas & indexes
├── schemas/
│   ├── userSchema.js       # User schema definition (name, email, password, timestamps)
│   └── decisionSchema.js   # Flexible Decision schema (alternatives, criteria, scores, AI insights)
├── seed/
│   └── seedDemoData.js     # Seeds sample "Best College for CSE" decision & demo user
└── README.md
```

## Setup & Configuration

1. The database layer uses **MongoDB Atlas** (cloud) or a local MongoDB instance.
2. The connection string is specified via `MONGODB_URI` in `.env`:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/decisioai?retryWrites=true&w=majority
   ```
3. To seed initial demo data for presentations or testing:
   ```bash
   node database/seed/seedDemoData.js
   ```

## Key Schemas

- **User**: Name, unique lowercase email, bcrypt-hashed password, timestamps.
- **Decision**:
  - `userId`: Reference to authenticated user.
  - `title`, `description`, `category`, `objective`.
  - `alternatives`: Dynamic array of 2 to 10 alternatives with numerical value maps.
  - `criteria`: Decision criteria with weights (totaling 100%) and optimization direction (`higher` / `lower`).
  - `calculatedScores`: Deterministically computed normalized and weighted scores.
  - `ranking`: Ordered ranking list from top score to lowest.
  - `riskAnalysis`: Categorized risks by severity (`Low`, `Medium`, `High`, `Critical`).
  - `aiRecommendation`: Structured AI reasoning from Google Gemini (summary, reasoning, strengths, weaknesses, risks, tradeoffs, confidence).
  - `decisionStability`: Sensitivity metrics and threshold triggers for what-if scenarios.
