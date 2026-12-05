# SENTINEL Architecture

## 1. Architectural Philosophy

SENTINEL is built as a **modular monolithic backend** paired with a **decoupled React + TypeScript intelligence dashboard**. Every architectural decision serves one core principle: **evidence traceability**.

- **Zero Fabrication Policy:** SENTINEL never invents sources, company facts, excerpts, or verification outcomes. If a claim cannot be grounded in a retrieved public source, it is marked `Unverified` or omitted.
- **Modular Separation:** API transport, Pydantic validation, domain services, SQLAlchemy persistence, and multi-agent orchestration live in distinct modules so the Phase 2/3 autonomous pipeline can plug in without rewriting the API or UI.

---

## 2. System Topology

```
+---------------------------------------------------------------+
|                Frontend (React + Vite + Tailwind)             |
|  Dashboard · New Investigation · History · Evidence Ledger    |
+-------------------------------+-------------------------------+
                                | REST / JSON (CORS enabled)
                                v
+---------------------------------------------------------------+
|                   FastAPI Modular Monolith                    |
|                                                               |
|  app/api/routes/          -> HTTP endpoints & status codes    |
|  app/schemas/             -> Pydantic request/response checks |
|  app/services/            -> Business logic & orchestration   |
|  app/agents/              -> 3-Agent pipeline contracts       |
|  app/models/ + database.py -> SQLAlchemy ORM + SQLite         |
+-------------------------------+-------------------------------+
                                |
                                v
+---------------------------------------------------------------+
|                 SQLite Persistence (sentinel.db)              |
|  investigations           · evidence_records                  |
+---------------------------------------------------------------+
```

---

## 3. Intended Three-Agent Investigation Pipeline

When autonomous execution is activated in subsequent phases, `InvestigationOrchestrator` coordinates three sequential, strictly scoped agents:

```
[Investigation Created: pending]
               |
               v
  1. Research Agent (status: researching)
     - Collects public company information (official site, filings, press, registries)
     - Captures verbatim excerpts and exact source URLs
     - Extracts discrete, testable factual claims
               |
               v
  2. Verification Agent (status: verifying)
     - Cross-checks each claim against retrieved source excerpts
     - Assigns verdict: Supported | Contradicted | Unverified
     - Calculates confidence score (0.0 - 1.0)
     - Writes traceable rows into the Evidence Ledger
               |
               v
  3. Analysis Agent (status: analyzing -> completed)
     - Synthesizes only from Evidence Ledger records
     - Produces structured report:
       * Executive Summary
       * Verified Findings
       * Contradictions
       * Unverified Claims
       * Sources
       * Limitations
```

If any stage encounters an unrecoverable error, the investigation transitions to `failed` with explicit error context rather than partial synthetic output.

---

## 4. The SENTINEL Evidence Ledger

The **Evidence Ledger** (`evidence_records` table) is the audit backbone of SENTINEL. Every non-trivial finding in a report must map back to at least one Evidence Ledger entry containing:

| Field | Type | Purpose |
| :--- | :--- | :--- |
| `id` | `UUID string` | Unique ledger record identifier |
| `investigation_id` | `UUID string (FK)` | Links record to parent `investigations` row |
| `claim` | `text` | Atomic factual claim or finding under review |
| `source_name` | `string` | Human-readable publisher or document title |
| `source_url` | `string` | Exact public URL where the evidence was observed |
| `evidence_excerpt` | `text` | Verbatim supporting or contradicting excerpt |
| `verdict` | `enum` | `Supported`, `Contradicted`, or `Unverified` |
| `confidence_score` | `float (0.0 - 1.0)` | Verification confidence score |
| `created_at` | `datetime (UTC)` | Timestamp when the record was logged |

---

## 5. Phase 1 Foundation Boundaries

In Phase 1:

- `POST /api/investigations` validates company input and persists investigations in `pending` status.
- `app/agents/base.py` and `app/agents/orchestrator.py` define the pipeline contracts without simulated agent runs.
- Frontend workspace and Evidence Ledger views render real persisted state and intentional empty states until Phase 2 populates real evidence.
