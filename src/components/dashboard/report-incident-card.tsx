import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FilePlus2 } from 'lucide-react';

export default function ReportIncidentCard() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <FilePlus2 className="h-6 w-6 text-primary" />
          Unified Reporting
        </CardTitle>
        <CardDescription>
          Report cyber-abuse from any platform with a single, streamlined form.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Witnessed or experienced online harassment, threats, or impersonation?
          Start your report here to take action. We'll guide you through the
          process.
        </p>
        <Link href="/reporting">
          <Button>
            Create New Report
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
