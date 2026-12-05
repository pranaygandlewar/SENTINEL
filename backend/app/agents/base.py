"""Abstract interfaces for SENTINEL investigation agents."""

from abc import ABC, abstractmethod
from enum import Enum
from typing import Any


class AgentStage(str, Enum):
    """Execution stages in the SENTINEL three-agent pipeline."""

    RESEARCH = "research"
    VERIFICATION = "verification"
    ANALYSIS = "analysis"


class BaseAgent(ABC):
    """Contract for autonomous investigation pipeline agents."""

    stage: AgentStage

    @abstractmethod
    async def run(self, investigation_id: str, context: dict[str, Any]) -> dict[str, Any]:
        """Execute the agent stage for a given investigation."""
        raise NotImplementedError
