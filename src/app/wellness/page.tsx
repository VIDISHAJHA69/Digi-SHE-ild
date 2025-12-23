import WellnessSupport from '@/components/wellness/wellness-support';
import { HeartPulse } from 'lucide-react';

export default function WellnessPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <HeartPulse className="h-8 w-8 text-primary" />
          Wellness & Mental Health Support
        </h1>
        <p className="text-muted-foreground mt-1">
          Access resources and get anonymous, trauma-aware support from our AI.
        </p>
      </div>
      <WellnessSupport />
    </div>
  );
}
