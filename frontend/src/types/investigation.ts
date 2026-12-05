export type InvestigationStatus =
  | "pending"
  | "researching"
  | "verifying"
  | "analyzing"
  | "completed"
  | "failed";

export type EvidenceVerdict = "Supported" | "Contradicted" | "Unverified";

export interface EvidenceRecord {
  id: string;
  investigation_id: string;
  claim: string;
  source_name: string;
  source_url: string;
  evidence_excerpt: string;
  verdict: EvidenceVerdict;
  confidence_score: number;
  created_at: string;
}

export interface InvestigationReport {
  executive_summary: string | null;
  verified_findings: string[];
  contradictions: string[];
  unverified_claims: string[];
  sources: string[];
  limitations: string[];
}

export interface InvestigationSummary {
  id: string;
  company_name: string;
  website_url: string | null;
  status: InvestigationStatus;
  created_at: string;
  updated_at: string;
}

export interface InvestigationDetail extends InvestigationSummary {
  evidence_records: EvidenceRecord[];
  report: InvestigationReport | null;
}

export interface InvestigationListResponse {
  items: InvestigationSummary[];
  total: number;
}

export interface CreateInvestigationPayload {
  company_name: string;
  website_url?: string | null;
}

export interface HealthResponse {
  status: string;
  service: string;
  version: string;
  environment: string;
  database: string;
  timestamp: string;
}

export interface ApiErrorEnvelope {
  error?: {
    code?: string;
    message?: string;
    details?: Array<{
      field?: string;
      message?: string;
      type?: string;
    }>;
  };
}
