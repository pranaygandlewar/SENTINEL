import {
  ApiErrorEnvelope,
  CreateInvestigationPayload,
  HealthResponse,
  InvestigationDetail,
  InvestigationListResponse,
} from "../types/investigation";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") || "http://127.0.0.1:8000";

export class ApiClientError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 0, code = "REQUEST_FAILED") {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
      ...init,
    });
  } catch {
    throw new ApiClientError(
      `Unable to reach SENTINEL API at ${API_BASE_URL}. Ensure the FastAPI server is running.`,
      0,
      "NETWORK_ERROR"
    );
  }

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    let code = `HTTP_${response.status}`;
    try {
      const data = (await response.json()) as ApiErrorEnvelope;
      if (data?.error?.message) {
        message = data.error.message;
        if (data.error.details && data.error.details.length > 0) {
          const detailMsg = data.error.details
            .map((d) => (d.field ? `${d.field}: ${d.message}` : d.message))
            .filter(Boolean)
            .join("; ");
          if (detailMsg) {
            message = detailMsg;
          }
        }
      }
      if (data?.error?.code) {
        code = data.error.code;
      }
    } catch {
      // Ignore non-JSON error payloads
    }
    throw new ApiClientError(message, response.status, code);
  }

  return (await response.json()) as T;
}

export function getHealth(): Promise<HealthResponse> {
  return request<HealthResponse>("/health");
}

export function listInvestigations(): Promise<InvestigationListResponse> {
  return request<InvestigationListResponse>("/api/investigations");
}

export function createInvestigation(
  payload: CreateInvestigationPayload
): Promise<InvestigationDetail> {
  return request<InvestigationDetail>("/api/investigations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getInvestigation(investigationId: string): Promise<InvestigationDetail> {
  return request<InvestigationDetail>(`/api/investigations/${encodeURIComponent(investigationId)}`);
}
