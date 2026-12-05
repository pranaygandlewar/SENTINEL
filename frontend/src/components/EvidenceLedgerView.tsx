import { useMemo, useState } from "react";
import { Filter, ShieldAlert } from "lucide-react";
import { EvidenceRecord, EvidenceVerdict } from "../types/investigation";
import { EvidenceLedgerTable } from "./EvidenceLedgerTable";

interface EvidenceLedgerViewProps {
  records: EvidenceRecord[];
}

const VERDICT_FILTERS: Array<"All" | EvidenceVerdict> = [
  "All",
  "Supported",
  "Contradicted",
  "Unverified",
];

export function EvidenceLedgerView({ records }: EvidenceLedgerViewProps) {
  const [verdictFilter, setVerdictFilter] = useState<"All" | EvidenceVerdict>("All");
  const [query, setQuery] = useState("");

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      if (verdictFilter !== "All" && record.verdict !== verdictFilter) {
        return false;
      }
      if (query.trim()) {
        const needle = query.toLowerCase();
        return (
          record.claim.toLowerCase().includes(needle) ||
          record.source_name.toLowerCase().includes(needle) ||
          record.evidence_excerpt.toLowerCase().includes(needle)
        );
      }
      return true;
    });
  }, [records, verdictFilter, query]);

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800/80 pb-5">
        <h1 className="text-xl font-semibold text-slate-100">SENTINEL Evidence Ledger</h1>
        <p className="mt-1 text-sm text-slate-400">
          Auditable claim-to-source ledger. Every intelligence claim must cite a verifiable
          source, verbatim excerpt, verdict, and confidence score.
        </p>
      </div>

      <div className="panel-surface rounded-xl p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-xs text-slate-400">
              <Filter className="h-3.5 w-3.5" />
              Verdict:
            </span>
            {VERDICT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setVerdictFilter(filter)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  verdictFilter === filter
                    ? "border-cyan-500/40 bg-cyan-500/15 text-cyan-200"
                    : "border-slate-800 bg-obsidian-950 text-slate-400 hover:text-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter claims or sources..."
            className="w-full rounded-lg border border-slate-800 bg-obsidian-950 px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/60 focus:outline-none sm:w-64"
          />
        </div>

        <EvidenceLedgerTable
          records={filteredRecords}
          emptyTitle="Evidence Ledger is Empty"
          emptyDescription="SENTINEL strictly prohibits fabricated sources or placeholder findings. Evidence records are written here when investigations execute through the Research and Verification agents."
        />

        <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
          <ShieldAlert className="h-3.5 w-3.5 text-cyan-400" />
          <span>
            Supported schema fields: Claim/Finding · Source Name · Source URL · Evidence Excerpt ·
            Verdict (Supported / Contradicted / Unverified) · Confidence Score · Timestamp
          </span>
        </div>
      </div>
    </div>
  );
}
