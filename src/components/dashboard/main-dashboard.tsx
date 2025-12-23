import ReportIncidentCard from './report-incident-card';
import ThreatMonitoringCard from './threat-monitoring-card';
import RiskAssessmentCard from './risk-assessment-card';
import SheGuardCard from './she-guard-card';
import EvidenceVaultSummary from './evidence-vault-summary';

export default function MainDashboard() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <ReportIncidentCard />
        <ThreatMonitoringCard />
        <RiskAssessmentCard />
        <div className="lg:hidden">
          <SheGuardCard />
        </div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <div className="hidden lg:block">
          <SheGuardCard />
        </div>
        <EvidenceVaultSummary />
      </div>
    </div>
  );
}
