import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, FolderLock } from 'lucide-react';
import { mockEvidence } from '@/lib/data';

export default function EvidenceVaultSummary() {
  const evidenceCount = mockEvidence.length;

  return (
    <Card className="shadow-lg flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Lock className="h-6 w-6 text-primary" />
          Secure Evidence Vault
        </CardTitle>
        <CardDescription>
          Your encrypted, tamper-proof evidence storage.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-col items-center justify-center text-center p-4 bg-secondary/50 rounded-lg">
          <FolderLock className="h-12 w-12 text-muted-foreground mb-2" />
          <p className="text-2xl font-bold">{evidenceCount}</p>
          <p className="text-sm text-muted-foreground">Items Secured</p>
        </div>
      </CardContent>
      <CardFooter>
        <Link href="/evidence-vault" className="w-full">
          <Button variant="outline" className="w-full">
            Manage Vault
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
