# Portfolio Atlas API

FastAPI backend that serves the portfolio content stored in `frontend/src/data/portfolio.json`.

## Setup

From the repository root:

```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Endpoints

- `GET /api/health` checks the service.
- `GET /api/portfolio` returns social links and all milestone details.
- `GET /api/locations` returns the milestone list.
- `GET /api/locations/{location_id}` returns one field-journal entry.
- `GET /api/milestones` returns a compact compatibility shape for the original map prototype.

The backend reads the same JSON file imported by the frontend. This keeps the stories in one editable source instead of maintaining separate copies in Python and TypeScript.
