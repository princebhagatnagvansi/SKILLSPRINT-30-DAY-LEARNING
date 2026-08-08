# SkillSprint — 30-Day Learning Tracker

A responsive MERN app for keeping an interview-preparation sprint on track. It provides secure accounts, JSON study-plan import, day checklists, question targets, video practice recordings, notes, search/filtering, dark mode, and live analytics.

## Stack

- React + Vite, React Router, Tailwind, Axios, React Hook Form, Recharts, Framer Motion
- Node/Express, MongoDB/Mongoose, JWT, Multer, Cloudinary

## Start locally

1. Install dependencies with npm from the repository root:

   ```bash
   npm install
   npm run install:all
   ```

2. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and a strong `JWT_SECRET`. Add Cloudinary credentials to enable durable video hosting.

3. Run both services:

   ```bash
   npm run dev
   ```

The client runs at `http://localhost:5173`; the API runs at `http://localhost:5000`.

## Study-plan JSON

Import [sample-study-plan.json](./sample-study-plan.json) from the dashboard. It contains the complete 30-day MERN Internship Bootcamp supplied for this tracker, including daily DSA, SQL/DBMS, project, interview, Tailwind and MCQ checklists. The accepted shape is:

```json
{
  "title": "My sprint",
  "days": [{
    "dayNumber": 1,
    "title": "JavaScript basics",
    "topics": ["Closures", "Promises"],
    "questionGroups": [{"topic": "JavaScript", "target": 10, "completed": 0}],
    "notes": ""
  }]
}
```

Imports safely cap plans at 30 days. Individual topic objects with `name`, `completed`, and `completedAt` are also supported.

## Deployment notes

Set `CLIENT_URL` to the deployed frontend domain and use a managed MongoDB URI. For production video uploads, configure all three Cloudinary values. Keep `JWT_SECRET` private and use HTTPS.
