import ReportIncidentCard from './report-incident-card';
import ThreatMonitoringCard from './threat-monitoring-card';
import RiskAssessmentCard from './risk-assessment-card';
import SheGuardSummaryCard from './she-guard-summary-card';
import EvidenceVaultSummary from './evidence-vault-summary';
import WellnessCard from './wellness-card';

export default function MainDashboard() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <ReportIncidentCard />
        <ThreatMonitoringCard />
        <RiskAssessmentCard />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SheGuardSummaryCard />
          <WellnessCard />
        </div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <EvidenceVaultSummary />
      </div>
    </div>
  );
}
