"""Pydantic schemas for investigations, evidence records, and reports."""

from datetime import datetime
from typing import List, Optional
from urllib.parse import urlparse
from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.models.investigation import EvidenceVerdict, InvestigationStatus


class InvestigationCreateRequest(BaseModel):
    """Payload to create a new company investigation."""

    company_name: str = Field(
        ...,
        min_length=1,
        max_length=200,
        description="Target company name to investigate.",
        examples=["Anthropic"],
    )
    website_url: Optional[str] = Field(
        default=None,
        max_length=500,
        description="Optional official company website URL (http:// or https://).",
        examples=["https://www.anthropic.com"],
    )

    @field_validator("company_name")
    @classmethod
    def validate_company_name(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("company_name must not be empty or whitespace only.")
        return cleaned

    @field_validator("website_url")
    @classmethod
    def validate_website_url(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        cleaned = value.strip()
        if not cleaned:
            return None
        parsed = urlparse(cleaned)
        if parsed.scheme not in {"http", "https"} or not parsed.netloc or "." not in parsed.netloc and not parsed.netloc.startswith("localhost"):
            raise ValueError("website_url must be a valid http:// or https:// URL.")
        return cleaned


class EvidenceRecordResponse(BaseModel):
    """Serialized evidence ledger entry."""

    model_config = ConfigDict(from_attributes=True)

    id: str
    investigation_id: str
    claim: str
    source_name: str
    source_url: str
    evidence_excerpt: str
    verdict: EvidenceVerdict
    confidence_score: float = Field(ge=0.0, le=1.0)
    created_at: datetime


class InvestigationReportSummary(BaseModel):
    """Structured final report sections (populated by Analysis Agent in a later phase)."""

    executive_summary: Optional[str] = None
    verified_findings: List[str] = Field(default_factory=list)
    contradictions: List[str] = Field(default_factory=list)
    unverified_claims: List[str] = Field(default_factory=list)
    sources: List[str] = Field(default_factory=list)
    limitations: List[str] = Field(default_factory=list)


class InvestigationSummaryResponse(BaseModel):
    """Summary representation of an investigation for list endpoints."""

    model_config = ConfigDict(from_attributes=True)

    id: str
    company_name: str
    website_url: Optional[str] = None
    status: InvestigationStatus
    created_at: datetime
    updated_at: datetime


class InvestigationDetailResponse(InvestigationSummaryResponse):
    """Detailed representation of a single investigation."""

    evidence_records: List[EvidenceRecordResponse] = Field(default_factory=list)
    report: Optional[InvestigationReportSummary] = None


class InvestigationListResponse(BaseModel):
    """Collection response for listing investigations."""

    items: List[InvestigationSummaryResponse]
    total: int
