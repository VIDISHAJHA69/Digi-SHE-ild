import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldCheck } from 'lucide-react';

export default function SheGuardSummaryCard() {
  return (
    <Card className="shadow-lg flex flex-col h-full bg-gradient-to-br from-primary/5 via-background to-background">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-primary" />
          She-Guard
        </CardTitle>
        <CardDescription>
          Enhanced protection for high-risk groups.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center text-center gap-4">
        <p className="text-sm text-muted-foreground">
          Activate and manage specialized protection against gender-based
          threats, harassment, and stalking.
        </p>
        <Link href="/she-guard">
          <Button variant="secondary">Manage She-Guard</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
