import RiskAssessmentCard from '@/components/dashboard/risk-assessment-card';
import ThreatMonitoringCard from '@/components/dashboard/threat-monitoring-card';
import ReportIncidentCard from '@/components/dashboard/report-incident-card';
import EvidenceVaultSummary from '@/components/dashboard/evidence-vault-summary';
import SheGuardSummaryCard from '@/components/dashboard/she-guard-summary-card';
import WellnessCard from '@/components/dashboard/wellness-card';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
       <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Your personal AI-powered safety hub.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          <RiskAssessmentCard />
          <ThreatMonitoringCard />
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          <ReportIncidentCard />
          <SheGuardSummaryCard />
          <EvidenceVaultSummary />
          <WellnessCard />
        </div>
      </div>
    </div>
  );
}
