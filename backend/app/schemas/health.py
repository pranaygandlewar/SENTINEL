"""Health check response schemas."""

from datetime import datetime
from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Health check payload."""

    status: str
    service: str
    version: str
    environment: str
    database: str
    timestamp: datetime
