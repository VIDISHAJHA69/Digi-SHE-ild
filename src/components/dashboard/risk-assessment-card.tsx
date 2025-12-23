'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  assessRisk,
  type RiskAssessmentOutput,
} from '@/ai/flows/dynamic-risk-assessment';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { BrainCircuit, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Badge } from '../ui/badge';

const formSchema = z.object({
  recentActivity: z.string().min(10, 'Please provide more detail.'),
  demographicInfo: z.string().min(5, 'Please provide more detail.'),
  currentSettings: z.string().min(5, 'Please provide more detail.'),
});

type FormData = z.infer<typeof formSchema>;

export default function RiskAssessmentCard() {
  const [assessment, setAssessment] = useState<RiskAssessmentOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      recentActivity:
        'Posted on social media, received several DMs from unknown users.',
      demographicInfo: '25-year-old female, content creator in the gaming niche.',
      currentSettings: 'Public profile, DMs open to everyone.',
    },
  });

  async function assessUserRiskAction(data: FormData) {
    setIsLoading(true);
    setError(null);
    setAssessment(null);
    try {
      const result = await assessRisk(data);
      setAssessment(result);
    } catch (e) {
      setError('Failed to assess risk. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  const getRiskBadgeVariant = (level: string) => {
    switch (level.toLowerCase()) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <BrainCircuit className="h-6 w-6 text-primary" />
          AI-Driven Risk Assessment
        </CardTitle>
        <CardDescription>
          Our AI engine dynamically classifies risk levels and suggests safety
          features.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(assessUserRiskAction)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="recentActivity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Recent Activity</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe recent online activity..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="demographicInfo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>User Profile</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., age, gender, occupation..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentSettings"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Safety Settings</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., public profile, DMs open"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Assess My Risk
            </Button>
            {error && <p className="text-sm text-destructive">{error}</p>}
            {assessment && (
              <Alert>
                <AlertTitle className="flex items-center gap-2">
                  <span>Assessment Result</span>
                  <Badge variant={getRiskBadgeVariant(assessment.riskLevel)}>
                    {assessment.riskLevel}
                  </Badge>
                </AlertTitle>
                <AlertDescription>
                  <p className="font-semibold mt-2">Recommendations:</p>
                  <p className="whitespace-pre-wrap">
                    {assessment.recommendations}
                  </p>
                  {assessment.enhancedProtectionNeeded && (
                    <p className="font-semibold mt-2 text-primary">
                      She-Guard Enhanced Protection is recommended.
                    </p>
                  )}
                </AlertDescription>
              </Alert>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
