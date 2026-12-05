"""Investigation REST API endpoints."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.investigation import (
    InvestigationCreateRequest,
    InvestigationDetailResponse,
    InvestigationListResponse,
    InvestigationSummaryResponse,
)
from app.services.investigation_service import InvestigationService

router = APIRouter(prefix="/api/investigations", tags=["Investigations"])


@router.get("", response_model=InvestigationListResponse)
def list_investigations(db: Session = Depends(get_db)) -> InvestigationListResponse:
    """List all recorded investigations ordered newest first."""
    investigations = InvestigationService.list_investigations(db)
    items = [InvestigationSummaryResponse.model_validate(item) for item in investigations]
    return InvestigationListResponse(items=items, total=len(items))


@router.post(
    "",
    response_model=InvestigationDetailResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_investigation(
    payload: InvestigationCreateRequest,
    db: Session = Depends(get_db),
) -> InvestigationDetailResponse:
    """Create a new investigation stored with a pending status."""
    investigation = InvestigationService.create_investigation(db, payload)
    return InvestigationDetailResponse(
        id=investigation.id,
        company_name=investigation.company_name,
        website_url=investigation.website_url,
        status=investigation.status,
        created_at=investigation.created_at,
        updated_at=investigation.updated_at,
        evidence_records=[],
        report=None,
    )


@router.get("/{investigation_id}", response_model=InvestigationDetailResponse)
def get_investigation(
    investigation_id: str,
    db: Session = Depends(get_db),
) -> InvestigationDetailResponse:
    """Retrieve an investigation and its stored evidence ledger entries."""
    investigation = InvestigationService.get_investigation_by_id(db, investigation_id)
    return InvestigationDetailResponse.model_validate(investigation)
