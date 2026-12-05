"""SQLAlchemy ORM models for company investigations and evidence records."""

from datetime import datetime, timezone
from enum import Enum
import uuid
from sqlalchemy import DateTime, Float, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class InvestigationStatus(str, Enum):
    """Lifecycle states of a SENTINEL company investigation."""

    PENDING = "pending"
    RESEARCHING = "researching"
    VERIFYING = "verifying"
    ANALYZING = "analyzing"
    COMPLETED = "completed"
    FAILED = "failed"


class EvidenceVerdict(str, Enum):
    """Verification outcomes supported by the SENTINEL Evidence Ledger."""

    SUPPORTED = "Supported"
    CONTRADICTED = "Contradicted"
    UNVERIFIED = "Unverified"


def utc_now() -> datetime:
    """Return current UTC timestamp."""
    return datetime.now(timezone.utc)


class Investigation(Base):
    """Represents a company intelligence investigation record."""

    __tablename__ = "investigations"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
    )
    company_name: Mapped[str] = mapped_column(String(200), nullable=False, index=True)
    website_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    status: Mapped[str] = mapped_column(
        String(32),
        nullable=False,
        default=InvestigationStatus.PENDING.value,
        index=True,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=utc_now,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=utc_now,
        onupdate=utc_now,
    )

    evidence_records: Mapped[list["EvidenceRecord"]] = relationship(
        back_populates="investigation",
        cascade="all, delete-orphan",
        order_by="EvidenceRecord.created_at.asc()",
    )


class EvidenceRecord(Base):
    """Represents a single traceable claim-to-evidence entry in the Evidence Ledger."""

    __tablename__ = "evidence_records"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
    )
    investigation_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("investigations.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    claim: Mapped[str] = mapped_column(Text, nullable=False)
    source_name: Mapped[str] = mapped_column(String(255), nullable=False)
    source_url: Mapped[str] = mapped_column(String(1000), nullable=False)
    evidence_excerpt: Mapped[str] = mapped_column(Text, nullable=False)
    verdict: Mapped[str] = mapped_column(
        String(32),
        nullable=False,
        default=EvidenceVerdict.UNVERIFIED.value,
    )
    confidence_score: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=utc_now,
    )

    investigation: Mapped[Investigation] = relationship(back_populates="evidence_records")
