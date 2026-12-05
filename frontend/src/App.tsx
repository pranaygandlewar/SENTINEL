import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Menu, Shield } from "lucide-react";
import {
  createInvestigation,
  getHealth,
  getInvestigation,
  listInvestigations,
} from "./api/client";
import { DashboardView } from "./components/DashboardView";
import { EvidenceLedgerView } from "./components/EvidenceLedgerView";
import { HistoryView } from "./components/HistoryView";
import { InvestigationLaunchForm } from "./components/InvestigationLaunchForm";
import { InvestigationWorkspace } from "./components/InvestigationWorkspace";
import { SettingsView } from "./components/SettingsView";
import { NavSection, Sidebar } from "./components/Sidebar";
import {
  EvidenceRecord,
  HealthResponse,
  InvestigationDetail,
  InvestigationSummary,
} from "./types/investigation";

export function App() {
  const [section, setSection] = useState<NavSection>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [healthChecking, setHealthChecking] = useState(false);

  const [investigations, setInvestigations] = useState<InvestigationSummary[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [selectedInvestigation, setSelectedInvestigation] =
    useState<InvestigationDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const fetchHealth = useCallback(async () => {
    setHealthChecking(true);
    try {
      const data = await getHealth();
      setHealth(data);
    } catch {
      setHealth(null);
    } finally {
      setHealthChecking(false);
    }
  }, []);

  const fetchInvestigations = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const data = await listInvestigations();
      setInvestigations(data.items);
    } catch (err) {
      setListError(
        err instanceof Error ? err.message : "Failed to load investigations from backend."
      );
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    void fetchHealth();
    void fetchInvestigations();
  }, [fetchHealth, fetchInvestigations]);

  const openInvestigationWorkspace = useCallback(async (id: string) => {
    setSection("workspace");
    setLoadingDetail(true);
    setDetailError(null);
    try {
      const detail = await getInvestigation(id);
      setSelectedInvestigation(detail);
    } catch (err) {
      setDetailError(
        err instanceof Error ? err.message : "Unable to load investigation details."
      );
      setSelectedInvestigation(null);
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  const handleCreateInvestigation = useCallback(
    async (companyName: string, websiteUrl?: string) => {
      const created = await createInvestigation({
        company_name: companyName,
        website_url: websiteUrl ?? null,
      });
      setInvestigations((prev) => [
        {
          id: created.id,
          company_name: created.company_name,
          website_url: created.website_url,
          status: created.status,
          created_at: created.created_at,
          updated_at: created.updated_at,
        },
        ...prev,
      ]);
      setSelectedInvestigation(created);
      setDetailError(null);
      setSection("workspace");
    },
    []
  );

  // Aggregate any real evidence records currently loaded (empty in Phase 1).
  const ledgerRecords: EvidenceRecord[] = selectedInvestigation?.evidence_records ?? [];

  return (
    <div className="flex min-h-screen bg-obsidian-950 text-slate-100">
      <Sidebar
        activeSection={section}
        onNavigate={(target) => setSection(target)}
        apiOnline={health ? health.status === "ok" : false}
        investigationCount={investigations.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex items-center justify-between border-b border-slate-800/80 bg-obsidian-950 px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-cyan-400" />
            <span className="text-sm font-semibold tracking-[0.14em]">SENTINEL</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-lg border border-slate-800 p-1.5 text-slate-300 hover:bg-slate-800"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {listError && (
            <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{listError}</span>
              </div>
              <button
                type="button"
                onClick={() => void fetchInvestigations()}
                className="rounded border border-rose-400/30 px-2.5 py-1 font-medium hover:bg-rose-500/20"
              >
                Retry
              </button>
            </div>
          )}

          {section === "dashboard" && (
            <DashboardView
              investigations={investigations}
              loading={loadingList}
              health={health}
              onCreateInvestigation={handleCreateInvestigation}
              onSelectInvestigation={(id) => void openInvestigationWorkspace(id)}
              onViewAllHistory={() => setSection("history")}
            />
          )}

          {section === "new-investigation" && (
            <div className="mx-auto max-w-3xl space-y-6">
              <div className="border-b border-slate-800/80 pb-5">
                <h1 className="text-xl font-semibold text-slate-100">New Investigation</h1>
                <p className="mt-1 text-sm text-slate-400">
                  Register a company dossier to initialize its workspace and Evidence Ledger.
                </p>
              </div>
              <InvestigationLaunchForm onSubmit={handleCreateInvestigation} />
            </div>
          )}

          {section === "history" && (
            <HistoryView
              investigations={investigations}
              loading={loadingList}
              onSelectInvestigation={(id) => void openInvestigationWorkspace(id)}
              onNewInvestigation={() => setSection("new-investigation")}
            />
          )}

          {section === "evidence-ledger" && (
            <EvidenceLedgerView records={ledgerRecords} />
          )}

          {section === "settings" && (
            <SettingsView
              health={health}
              checking={healthChecking}
              onRefreshHealth={() => void fetchHealth()}
            />
          )}

          {section === "workspace" && (
            <InvestigationWorkspace
              investigation={selectedInvestigation}
              loading={loadingDetail}
              error={detailError}
              onBack={() => setSection("dashboard")}
              onRefresh={(id) => void openInvestigationWorkspace(id)}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
