"""Service layer for managing investigation lifecycle and persistence."""

from typing import Optional
from sqlalchemy import desc, select
from sqlalchemy.orm import Session, selectinload

from app.core.errors import SentinelAPIError
from app.models.investigation import Investigation, InvestigationStatus
from app.schemas.investigation import InvestigationCreateRequest


class InvestigationService:
    """Encapsulates persistence and retrieval logic for investigations."""

    @staticmethod
    def create_investigation(
        db: Session,
        payload: InvestigationCreateRequest,
    ) -> Investigation:
        """Create and persist a new investigation in pending state."""
        investigation = Investigation(
            company_name=payload.company_name,
            website_url=payload.website_url,
            status=InvestigationStatus.PENDING.value,
        )
        db.add(investigation)
        db.commit()
        db.refresh(investigation)
        return investigation

    @staticmethod
    def list_investigations(db: Session) -> list[Investigation]:
        """Return all investigations ordered newest first."""
        stmt = select(Investigation).order_by(desc(Investigation.created_at))
        return list(db.scalars(stmt).all())

    @staticmethod
    def get_investigation_by_id(
        db: Session,
        investigation_id: str,
    ) -> Investigation:
        """Retrieve a single investigation with its evidence ledger entries."""
        stmt = (
            select(Investigation)
            .options(selectinload(Investigation.evidence_records))
            .where(Investigation.id == investigation_id)
        )
        investigation: Optional[Investigation] = db.scalars(stmt).first()
        if investigation is None:
            raise SentinelAPIError(
                status_code=404,
                code="INVESTIGATION_NOT_FOUND",
                message=f"Investigation '{investigation_id}' was not found.",
            )
        return investigation
