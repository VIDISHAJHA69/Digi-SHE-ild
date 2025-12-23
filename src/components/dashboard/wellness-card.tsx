import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HeartPulse } from 'lucide-react';

export default function WellnessCard() {
  return (
    <Card className="shadow-lg flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <HeartPulse className="h-6 w-6 text-primary" />
          Wellness Support
        </CardTitle>
        <CardDescription>
          Mental health resources and AI-driven emotional support.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center text-center gap-4">
        <p className="text-sm text-muted-foreground">
          Your mental well-being is important. Access anonymous support, coping
          strategies, and professional resources designed for victims of online
          abuse.
        </p>
        <Link href="/wellness">
          <Button variant="secondary">Access Support</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
