# Portfolio Atlas API

FastAPI backend for portfolio content.

## Setup

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

- `GET /api/health` checks the service.
- `GET /api/milestones` returns the map landmarks.

Milestones are currently sample data in `main.py`; replace them with final portfolio content or a database later.
