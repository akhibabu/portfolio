import json
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Portfolio Atlas API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Keep portfolio content in one source of truth. The frontend imports this
# JSON at build time; the API reads the same file when the app is run from
# the repository root.
PORTFOLIO_DATA = (
    Path(__file__).resolve().parent.parent
    / "frontend"
    / "src"
    / "data"
    / "portfolio.json"
)


def load_portfolio() -> dict[str, Any]:
    if not PORTFOLIO_DATA.is_file():
        raise HTTPException(
            status_code=500,
            detail="Portfolio data file was not found. Run the API from the repository checkout.",
        )

    try:
        with PORTFOLIO_DATA.open("r", encoding="utf-8") as data_file:
            payload = json.load(data_file)
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=500, detail="Portfolio data contains invalid JSON.") from exc

    if not isinstance(payload, dict) or not isinstance(payload.get("locations"), list):
        raise HTTPException(status_code=500, detail="Portfolio data has an invalid structure.")

    return payload


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "portfolio-atlas-api"}


@app.get("/api/portfolio")
def get_portfolio() -> dict[str, Any]:
    return load_portfolio()


@app.get("/api/locations")
def get_locations() -> list[dict[str, Any]]:
    return load_portfolio()["locations"]


@app.get("/api/locations/{location_id}")
def get_location(location_id: str) -> dict[str, Any]:
    for location in load_portfolio()["locations"]:
        if location.get("id") == location_id:
            return location
    raise HTTPException(status_code=404, detail="Portfolio location not found.")


@app.get("/api/milestones")
def get_milestones() -> list[dict[str, Any]]:
    # Compatibility endpoint for the first prototype.
    return [
        {
            "id": item["id"],
            "number": item["number"],
            "title": item["title"],
            "category": item["category"],
            "description": item["summary"],
            "year": item["year"],
            "x": item["x"],
            "y": item["y"],
            "scale": item["scale"],
        }
        for item in load_portfolio()["locations"]
    ]
