import ReportIncidentCard from './report-incident-card';
import ThreatMonitoringCard from './threat-monitoring-card';
import EvidenceVaultSummary from './evidence-vault-summary';
import RiskAssessmentCard from './risk-assessment-card';
import SheGuardCard from './she-guard-card';

export default function MainDashboard() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <ReportIncidentCard />
        <ThreatMonitoringCard />
        <RiskAssessmentCard />
      </div>
      <div className="lg:col-span-1 space-y-6">
        <SheGuardCard />
        <EvidenceVaultSummary />
      </div>
    </div>
  );
}
