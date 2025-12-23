import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockThreats } from '@/lib/data';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

const ThreatIcon = ({ level }: { level: 'high' | 'medium' | 'low' }) => {
  switch (level) {
    case 'high':
      return <AlertTriangle className="h-5 w-5 text-destructive" />;
    case 'medium':
      return <AlertTriangle className="h-5 w-5 text-accent" />;
    default:
      return <ShieldAlert className="h-5 w-5 text-muted-foreground" />;
  }
};

export default function ThreatMonitoringCard() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <ShieldAlert className="h-6 w-6 text-primary" />
          Real-Time Threat Monitoring
        </CardTitle>
        <CardDescription>
          Active alerts based on scans of your connected accounts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockThreats.map((threat) => (
            <div
              key={threat.id}
              className="flex items-start gap-4 p-3 bg-secondary/50 rounded-lg"
            >
              <ThreatIcon level={threat.level} />
              <div className="flex-1">
                <p className="text-sm font-medium">{threat.description}</p>
                <p className="text-xs text-muted-foreground">
                  {threat.timestamp}
                </p>
              </div>
              <Button variant="ghost" size="sm">
                Review
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
