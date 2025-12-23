import SheGuardCard from '@/components/she-guard/she-guard-card';
import { ShieldCheck } from 'lucide-react';

export default function SheGuardPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-primary" />
          She-Guard Enhanced Protection
        </h1>
        <p className="text-muted-foreground mt-1">
          Specialized protection mechanisms for female and underage users to
          combat gender-based abuse, harassment, and stalking.
        </p>
      </div>
      <SheGuardCard />
    </div>
  );
}
