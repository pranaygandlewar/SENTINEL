# SENTINEL

**Autonomous Company Intelligence Investigation Platform**  
*Built for the Homingo Hackathon — Edition 01 (Agents Track · Bring Your Own)*

SENTINEL investigates companies using publicly available information and produces evidence-backed intelligence reports anchored by the **SENTINEL Evidence Ledger**.

---

## Problem Being Solved

Company research and due diligence workflows routinely suffer from two failure modes:

1. **Manual fragmentation:** Analysts spend hours cross-referencing company websites, press releases, registries, and disclosures across disconnected tabs.
2. **Unverified AI summaries:** Standard LLM outputs frequently hallucinate facts, conflate entities, or omit verifiable citations.

SENTINEL solves this by separating **collection**, **verification**, and **synthesis** into an auditable three-agent workflow where every important finding is traceable to a primary source, verbatim excerpt, verdict (`Supported` / `Contradicted` / `Unverified`), and confidence score.

---

## Phase 1 Scope (Current Foundation)

Phase 1 delivers the complete full-stack foundation:

- **Modular FastAPI Backend** with SQLite + SQLAlchemy persistence, Pydantic validation, CORS, environment configuration, and structured error envelopes.
- **Dark Intelligence Operations Frontend** with Dashboard, New Investigation flow, Investigation History, Investigation Workspace, Evidence Ledger, Intelligence Report layout, and Settings.
- **Zero Fabrication Guarantee:** Investigations persist with `pending` status and never generate fake findings, synthetic sources, or simulated agent outputs.

---

## Architecture Overview

SENTINEL uses a **modular monolithic backend** paired with a **separate React + TypeScript frontend** communicating over a REST JSON API.

Planned autonomous pipeline (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for full details):

1. **Research Agent** — collects public company information and source excerpts.
2. **Verification Agent** — evaluates claims against retrieved evidence in the **Evidence Ledger**.
3. **Analysis Agent** — synthesizes verified findings, contradictions, unverified claims, sources, and limitations into the final report.

---

## Technology Stack

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React

### Backend
- Python
- FastAPI + Uvicorn
- Pydantic & Pydantic Settings
- SQLAlchemy + SQLite
- Pytest + HTTPX

---

## Folder Structure

```text
SENTINEL/
├── backend/
│   ├── app/
│   │   ├── agents/           # Phase 2+ multi-agent interfaces & orchestrator contract
│   │   ├── api/
│   │   │   └── routes/       # Health & investigation REST endpoints
│   │   ├── core/             # Config & structured error handlers
│   │   ├── models/           # SQLAlchemy ORM models (Investigation, EvidenceRecord)
│   │   ├── schemas/          # Pydantic request/response schemas
│   │   ├── services/         # Investigation persistence & query services
│   │   ├── database.py       # SQLite engine & session lifecycle
│   │   └── main.py           # FastAPI app factory
│   ├── tests/                # Pytest API integration tests
│   ├── .env.example
│   ├── pyproject.toml
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/              # Typed REST client
│   │   ├── components/       # Sidebar, Dashboard, Workspace, Evidence Ledger, History, Settings
│   │   ├── types/            # Shared TypeScript interfaces
│   │   ├── utils/            # Formatting & URL normalization helpers
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── docs/
│   └── ARCHITECTURE.md
├── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

---

## Setup Instructions

### 1. Backend Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```

*(On macOS/Linux: `source .venv/bin/activate` and `cp .env.example .env`)*

### 2. Frontend Setup

```powershell
cd frontend
npm install
copy .env.example .env
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Default | Description |
| :--- | :--- | :--- |
| `APP_NAME` | `SENTINEL Intelligence API` | Service display name |
| `APP_VERSION` | `0.1.0` | API semantic version |
| `ENVIRONMENT` | `development` | Runtime environment |
| `DEBUG` | `true` | Debug mode flag |
| `API_HOST` | `127.0.0.1` | Uvicorn bind host |
| `API_PORT` | `8000` | Uvicorn bind port |
| `DATABASE_URL` | `sqlite:///./sentinel.db` | SQLAlchemy database connection URL |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Allowed frontend origins (comma-separated) |

### Frontend (`frontend/.env`)

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://127.0.0.1:8000` | Backend API base URL |

---

## Run Instructions

### Start the Backend (Port 8000)

```powershell
cd backend
.\.venv\Scripts\uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Interactive OpenAPI docs will be available at `http://127.0.0.1:8000/docs`.

### Start the Frontend (Port 5173)

```powershell
cd frontend
npm run dev
```

Open `http://127.0.0.1:5173` in your browser.

---

## API Endpoints

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Check API and SQLite database connectivity |
| `GET` | `/api/investigations` | List all investigations ordered newest first |
| `POST` | `/api/investigations` | Create a new investigation (`status: "pending"`) |
| `GET` | `/api/investigations/{investigation_id}` | Fetch investigation detail and Evidence Ledger records |

---

## Testing Instructions

Run the backend test suite with Pytest:

```powershell
cd backend
.\.venv\Scripts\pytest -v
```

Run frontend typecheck and production build verification:

```powershell
cd frontend
npm run typecheck
npm run build
```

---

## GitHub Repository Information

- **Repository Name:** `Sentinel-Company-Intelligence`
- **Visibility:** Public
- **Initial Branch:** `main`
- **Description:** *"SENTINEL is an autonomous company intelligence investigator that researches public information and produces evidence-backed reports."*
