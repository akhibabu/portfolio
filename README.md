# Portfolio Atlas

A personal portfolio presented as a vertically scrollable explorer's map. Each landmark opens a dedicated field-journal page with the project's story, role, technologies, challenges, lessons and proof-of-work links.

## Stack

- Frontend: React + TypeScript + Vite
- Backend: Python + FastAPI
- Portfolio content: shared JSON file at `frontend/src/data/portfolio.json`

## Project structure

- `frontend/` React and TypeScript application
- `frontend/src/data/portfolio.json` milestone stories and social links
- `backend/` FastAPI application serving the shared portfolio data

## Run locally

Terminal 1, from the repository root:

```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Terminal 2, from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to FastAPI at `http://127.0.0.1:8000`.

## Content editing

Edit `frontend/src/data/portfolio.json` to change milestone titles, dates, map positions, descriptions, long-form sections, technologies, challenges, lessons, proof links or social profiles. The frontend imports this file as its offline fallback and the FastAPI backend serves the same file from `/api/portfolio`.

The current content includes eight milestones. Some proof links are intentionally marked as unavailable until the correct source repository or profile URL is supplied; do not replace those with unrelated links.

## API

- `GET /api/health`
- `GET /api/portfolio`
- `GET /api/locations`
- `GET /api/locations/{location_id}`
- `GET /api/milestones` (compatibility endpoint for the original prototype)
