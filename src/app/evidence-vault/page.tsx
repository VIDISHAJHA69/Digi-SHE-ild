import EvidenceList from '@/components/evidence-vault/evidence-list';
import { FolderLock } from 'lucide-react';

export default function EvidenceVaultPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Secure Evidence Vault
        </h1>
        <p className="text-muted-foreground mt-1">
          Your Stored Evidence
        </p>
      </div>
      <p className="text-muted-foreground">All your captured evidence is encrypted and stored securely.</p>
      <EvidenceList />
    </div>
  );
}
