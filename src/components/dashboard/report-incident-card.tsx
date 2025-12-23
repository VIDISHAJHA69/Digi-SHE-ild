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
          Report & Legal Guidance
        </CardTitle>
        <CardDescription>
          One-stop solution to report abuse, get legal info, and contact support.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Streamline the reporting process across platforms, understand your legal rights, and connect with cyber cells and NGOs. Our AI will help you draft complaints.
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
