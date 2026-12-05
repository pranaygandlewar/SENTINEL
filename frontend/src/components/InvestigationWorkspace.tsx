import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  FileSearch,
  FileText,
  Globe,
  HelpCircle,
  Info,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { InvestigationDetail } from "../types/investigation";
import { formatTimestamp } from "../utils/format";
import { EvidenceLedgerTable } from "./EvidenceLedgerTable";
import { StatusBadge } from "./StatusBadge";

interface InvestigationWorkspaceProps {
  investigation: InvestigationDetail | null;
  loading: boolean;
  error: string | null;
  onBack: () => void;
  onRefresh: (id: string) => void;
}

export function InvestigationWorkspace({
  investigation,
  loading,
  error,
  onBack,
  onRefresh,
}: InvestigationWorkspaceProps) {
  if (loading && !investigation) {
    return (
      <div className="space-y-4">
        <div className="h-24 animate-pulse rounded-xl border border-slate-800 bg-obsidian-900" />
        <div className="h-64 animate-pulse rounded-xl border border-slate-800 bg-obsidian-900" />
      </div>
    );
  }

  if (error || !investigation) {
    return (
      <div className="panel-surface rounded-xl p-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Dashboard
        </button>
        <div className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          {error || "Investigation record could not be loaded."}
        </div>
      </div>
    );
  }

  const timelineSteps = [
    {
      name: "Investigation Queued",
      detail: `Created in SQLite with status '${investigation.status}'.`,
      timestamp: formatTimestamp(investigation.created_at),
      state: "recorded" as const,
    },
    {
      name: "Research Agent",
      detail: "Public source discovery and document extraction (Phase 2).",
      timestamp: "Awaiting execution engine",
      state: "awaiting" as const,
    },
    {
      name: "Verification Agent",
      detail: "Claim-against-evidence cross-checking and scoring (Phase 2).",
      timestamp: "Awaiting execution engine",
      state: "awaiting" as const,
    },
    {
      name: "Analysis Agent",
      detail: "Intelligence brief synthesis and report compilation (Phase 3).",
      timestamp: "Awaiting execution engine",
      state: "awaiting" as const,
    },
  ];

  const report = investigation.report;

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        <button
          type="button"
          onClick={() => onRefresh(investigation.id)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Dossier
        </button>
      </div>

      {/* Company Overview & Investigation Status */}
      <section className="panel-surface rounded-xl p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-semibold text-slate-100">
                {investigation.company_name}
              </h1>
              <StatusBadge status={investigation.status} />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-slate-500" />
                {investigation.website_url ? (
                  <a
                    href={investigation.website_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    {investigation.website_url}
                  </a>
                ) : (
                  <span className="text-slate-500">No official website provided</span>
                )}
              </span>

              <span className="font-mono text-[11px] text-slate-500">
                ID: {investigation.id}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs sm:w-auto">
            <div className="rounded-lg border border-slate-800/80 bg-obsidian-950 px-3.5 py-2.5">
              <span className="text-[11px] text-slate-500">Created</span>
              <p className="mt-0.5 font-mono text-slate-200">
                {formatTimestamp(investigation.created_at)}
              </p>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-obsidian-950 px-3.5 py-2.5">
              <span className="text-[11px] text-slate-500">Updated</span>
              <p className="mt-0.5 font-mono text-slate-200">
                {formatTimestamp(investigation.updated_at)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3.5 py-2.5 text-xs text-cyan-200/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <span>
            This investigation is persisted in <span className="font-mono">pending</span> state.
            Autonomous research, verification, and synthesis agents will execute against this
            record in Phase 2 without synthetic placeholder data.
          </span>
        </div>
      </section>

      {/* Agent Activity Timeline + Research Findings + Verification Results */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Agent Activity Timeline */}
        <section className="panel-surface rounded-xl p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">Agent Activity Timeline</h2>
            <span className="font-mono text-[11px] text-slate-500">3-Stage Pipeline</span>
          </div>

          <ol className="space-y-4">
            {timelineSteps.map((step, index) => (
              <li key={step.name} className="relative flex gap-3">
                {index !== timelineSteps.length - 1 && (
                  <span
                    className="absolute left-3.5 top-8 h-full w-px bg-slate-800"
                    aria-hidden="true"
                  />
                )}
                <div
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                    step.state === "recorded"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                      : "border-slate-700 bg-obsidian-950 text-slate-500"
                  }`}
                >
                  {step.state === "recorded" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                </div>
                <div className="min-w-0 flex-1 pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-200">{step.name}</span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {step.timestamp}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Research Findings & Verification Results */}
        <div className="space-y-6 lg:col-span-7">
          <section className="panel-surface rounded-xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileSearch className="h-4 w-4 text-cyan-400" />
                <h2 className="text-sm font-semibold text-slate-100">Research Findings</h2>
              </div>
              <span className="rounded border border-slate-800 bg-obsidian-950 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                0 items
              </span>
            </div>
            <div className="rounded-lg border border-dashed border-slate-800 bg-obsidian-950/60 p-5 text-xs text-slate-400">
              No public intelligence collected yet. The Research Agent has not been invoked on this
              dossier.
            </div>
          </section>

          <section className="panel-surface rounded-xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-cyan-400" />
                <h2 className="text-sm font-semibold text-slate-100">Verification Results</h2>
              </div>
              <span className="rounded border border-slate-800 bg-obsidian-950 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                Pending verification
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-slate-800/80 bg-obsidian-950 p-3">
                <div className="text-[11px] text-emerald-400">Supported</div>
                <div className="mt-1 font-mono text-lg font-semibold text-slate-200">
                  {investigation.evidence_records.filter((r) => r.verdict === "Supported").length}
                </div>
              </div>
              <div className="rounded-lg border border-slate-800/80 bg-obsidian-950 p-3">
                <div className="text-[11px] text-rose-400">Contradicted</div>
                <div className="mt-1 font-mono text-lg font-semibold text-slate-200">
                  {
                    investigation.evidence_records.filter((r) => r.verdict === "Contradicted")
                      .length
                  }
                </div>
              </div>
              <div className="rounded-lg border border-slate-800/80 bg-obsidian-950 p-3">
                <div className="text-[11px] text-slate-400">Unverified</div>
                <div className="mt-1 font-mono text-lg font-semibold text-slate-200">
                  {investigation.evidence_records.filter((r) => r.verdict === "Unverified").length}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Evidence Ledger Section */}
      <section className="panel-surface rounded-xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">
              SENTINEL Evidence Ledger
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Every claim linked to its primary source, verbatim excerpt, verdict, and confidence.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-400">
            {investigation.evidence_records.length} record(s)
          </span>
        </div>

        <EvidenceLedgerTable records={investigation.evidence_records} />
      </section>

      {/* Intelligence Report Layout */}
      <section className="panel-surface rounded-xl p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-100">
                Intelligence Assessment Report
              </h2>
              <p className="text-xs text-slate-400">
                Structured output schema prepared for the Analysis Agent.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled
            title="Report export will be enabled once Analysis Agent report generation is implemented."
            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-950 px-3 py-1.5 text-xs font-medium text-slate-500"
          >
            <Download className="h-3.5 w-3.5" />
            Export Report (Planned)
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-800/80 bg-obsidian-950/60 p-4 md:col-span-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Cpu className="h-3.5 w-3.5 text-cyan-400" />
              Executive Summary
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {report?.executive_summary ??
                "Pending Analysis Agent synthesis. An executive summary will be generated strictly from verified Evidence Ledger entries."}
            </p>
          </div>

          <ReportSectionCard
            title="Verified Findings"
            icon={<CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
            items={report?.verified_findings ?? []}
            emptyText="No verified findings recorded yet."
          />

          <ReportSectionCard
            title="Contradictions"
            icon={<AlertTriangle className="h-3.5 w-3.5 text-rose-400" />}
            items={report?.contradictions ?? []}
            emptyText="No contradictions detected yet."
          />

          <ReportSectionCard
            title="Unverified Claims"
            icon={<HelpCircle className="h-3.5 w-3.5 text-amber-400" />}
            items={report?.unverified_claims ?? []}
            emptyText="No unverified claims logged yet."
          />

          <ReportSectionCard
            title="Sources"
            icon={<Globe className="h-3.5 w-3.5 text-cyan-400" />}
            items={report?.sources ?? []}
            emptyText="No sources cited yet."
          />

          <div className="md:col-span-2">
            <ReportSectionCard
              title="Limitations"
              icon={<Info className="h-3.5 w-3.5 text-slate-400" />}
              items={report?.limitations ?? []}
              emptyText="Source coverage gaps, access constraints, and temporal caveats will be documented here."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ReportSectionCard({
  title,
  icon,
  items,
  emptyText,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
  emptyText: string;
}) {
  return (
    <div className="rounded-lg border border-slate-800/80 bg-obsidian-950/60 p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
        {icon}
        {title}
      </div>
      {items.length === 0 ? (
        <p className="mt-2 text-xs text-slate-500">{emptyText}</p>
      ) : (
        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-300">
          {items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
