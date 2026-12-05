import { ExternalLink, FileCheck2 } from "lucide-react";
import { EvidenceRecord } from "../types/investigation";
import { formatTimestamp } from "../utils/format";
import { VerdictBadge } from "./StatusBadge";

interface EvidenceLedgerTableProps {
  records: EvidenceRecord[];
  emptyTitle?: string;
  emptyDescription?: string;
}

export function EvidenceLedgerTable({
  records,
  emptyTitle = "No Evidence Records Logged",
  emptyDescription = "Records will appear here only after public sources are retrieved and evaluated by the Research and Verification agents in Phase 2+.",
}: EvidenceLedgerTableProps) {
  if (records.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-800 bg-obsidian-950/60 px-6 py-10 text-center">
        <FileCheck2 className="mx-auto h-7 w-7 text-slate-600" />
        <p className="mt-2.5 text-sm font-medium text-slate-300">{emptyTitle}</p>
        <p className="mx-auto mt-1 max-w-lg text-xs leading-relaxed text-slate-500">
          {emptyDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-800/80">
      <table className="min-w-full divide-y divide-slate-800/80 text-left text-xs">
        <thead className="bg-obsidian-950 text-[11px] uppercase tracking-wider text-slate-400">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Claim / Finding
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Source
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Evidence Excerpt
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Verdict
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Confidence
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Timestamp
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/70 bg-obsidian-900/50">
          {records.map((record) => (
            <tr key={record.id} className="align-top transition-colors hover:bg-slate-800/30">
              <td className="max-w-xs px-4 py-3.5 text-slate-200">{record.claim}</td>
              <td className="px-4 py-3.5">
                <div className="font-medium text-slate-200">{record.source_name}</div>
                <a
                  href={record.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300"
                >
                  Source link
                  <ExternalLink className="h-3 w-3" />
                </a>
              </td>
              <td className="max-w-sm px-4 py-3.5 text-slate-400">
                <blockquote className="border-l-2 border-slate-700 pl-2.5 italic">
                  {record.evidence_excerpt}
                </blockquote>
              </td>
              <td className="px-4 py-3.5">
                <VerdictBadge verdict={record.verdict} />
              </td>
              <td className="px-4 py-3.5 font-mono text-slate-300">
                {Math.round(record.confidence_score * 100)}%
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 font-mono text-[11px] text-slate-400">
                {formatTimestamp(record.created_at)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
