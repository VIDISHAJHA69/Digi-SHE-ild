import EvidenceList from '@/components/evidence-vault/evidence-list';
import { Lock } from 'lucide-react';

export default function EvidenceVaultPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <Lock className="h-8 w-8 text-primary" />
          Secure Evidence Vault
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your encrypted, tamper-proof evidence for all reported incidents.
        </p>
      </div>
      <EvidenceList />
    </div>
  );
}
