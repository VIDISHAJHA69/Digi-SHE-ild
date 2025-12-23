import SupportResources from '@/components/wellness/support-resources';
import { HeartPulse } from 'lucide-react';

export default function WellnessPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <HeartPulse className="h-8 w-8 text-primary" />
          Mental Health & Well-being
        </h1>
        <p className="text-muted-foreground mt-1">
          You are not alone. Here are some resources that can help you through this difficult time.
        </p>
      </div>
      <SupportResources />
    </div>
  );
}
