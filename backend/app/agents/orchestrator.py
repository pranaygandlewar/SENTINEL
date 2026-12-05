"""Pipeline orchestrator contract for Phase 2+ agent execution."""

from app.agents.base import AgentStage


class InvestigationOrchestrator:
    """Coordinates Research, Verification, and Analysis agents.

    In Phase 1, investigations remain in `pending` state and are not executed
    with simulated or fabricated findings.
    """

    PIPELINE_ORDER: tuple[AgentStage, ...] = (
        AgentStage.RESEARCH,
        AgentStage.VERIFICATION,
        AgentStage.ANALYSIS,
    )

    async def execute(self, investigation_id: str) -> None:
        """Run the full multi-agent pipeline (scheduled for Phase 2+)."""
        raise NotImplementedError(
            f"Autonomous pipeline execution for '{investigation_id}' is not enabled in Phase 1."
        )
