import ReportIncidentCard from './report-incident-card';
import ThreatMonitoringCard from './threat-monitoring-card';
import EvidenceList from '../evidence-vault/evidence-list';
import RiskAssessmentCard from './risk-assessment-card';
import SheGuardCard from './she-guard-card';
import { Lock } from 'lucide-react';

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
        <div>
          <div className="space-y-2 mb-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-3">
              <Lock className="h-7 w-7 text-primary" />
              Secure Evidence Vault
            </h2>
            <p className="text-muted-foreground text-sm">
              Manage your encrypted, tamper-proof evidence for all reported incidents.
            </p>
          </div>
          <EvidenceList />
        </div>
      </div>
    </div>
  );
}
