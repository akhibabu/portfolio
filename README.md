# Portfolio Atlas

A personal portfolio presented as an interactive, vertically scrollable explorer's map.

## Stack

- Frontend: React + TypeScript + Vite
- Backend: Python + FastAPI

## Project structure

- `frontend/` React and TypeScript application
- `backend/` FastAPI application

## Run locally

Start the API from `backend/` with `uvicorn main:app --reload --port 8000`.
Start the frontend from `frontend/` with `npm install` and `npm run dev`.

The frontend proxies `/api` requests to the local FastAPI server. The milestones are sample portfolio content and should be replaced with final project details before launch.
