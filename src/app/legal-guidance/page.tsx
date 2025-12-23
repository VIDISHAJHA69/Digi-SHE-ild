import LegalGuidance from '@/components/legal-guidance/legal-guidance';
import Faq from '@/components/legal-guidance/faq';
import { Gavel } from 'lucide-react';

export default function LegalGuidancePage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <Gavel className="h-8 w-8 text-primary" />
          In-App Legal Guidance
        </h1>
        <p className="text-muted-foreground mt-1">
          Understand your rights and discover local resources to help you take action.
        </p>
      </div>
      <LegalGuidance />
      <Faq />
    </div>
  );
}
