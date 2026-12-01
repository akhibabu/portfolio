from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Portfolio Atlas API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Milestone(BaseModel):
    id: str
    number: str
    title: str
    category: str
    description: str
    year: str
    x: int
    y: int
    scale: float


MILESTONES = [
    Milestone(id="beginning", number="01", title="The Beginning", category="First steps",
              description="The first experiments, the first lines of code, and the curiosity that started the journey.",
              year="2023", x=24, y=17, scale=1.0),
    Milestone(id="lastmile", number="02", title="LastMile", category="Software project",
              description="A milestone in building practical software and thinking through real user journeys.",
              year="2024", x=72, y=34, scale=1.2),
    Milestone(id="hospital", number="03", title="AI Hospital System", category="Multi-agent AI",
              description="A multi-agent healthcare workflow built around intake, diagnosis, emergency support and coordination.",
              year="2025", x=29, y=54, scale=1.45),
    Milestone(id="optimization", number="04", title="LLM Optimization Pipeline", category="AI engineering",
              description="A pipeline for quantization, pruning, speculative decoding and repeatable model benchmarking.",
              year="2026", x=74, y=73, scale=1.8),
    Milestone(id="unknown", number="05", title="Uncharted Territory", category="Still exploring",
              description="The next landmark has not been drawn yet. New work will extend the map as the journey continues.",
              year="Future", x=86, y=88, scale=1.35),
]


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "portfolio-atlas-api"}


@app.get("/api/milestones", response_model=list[Milestone])
def get_milestones():
    return MILESTONES
