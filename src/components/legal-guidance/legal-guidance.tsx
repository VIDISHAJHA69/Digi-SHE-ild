'use client';

import { useState } from 'react';
import {
  getLegalGuidance,
  type LegalGuidanceOutput,
} from '@/ai/flows/legal-guidance-flow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Gavel, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '../ui/card';

export default function LegalGuidance() {
  const [guidance, setGuidance] = useState<LegalGuidanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userInput, setUserInput] = useState(
    'I am being harassed online with threatening messages.'
  );

  async function getGuidanceAction() {
    if (!userInput.trim()) {
      setError('Please describe your situation to get legal guidance.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGuidance(null);
    try {
      const result = await getLegalGuidance({ incidentDetails: userInput });
      setGuidance(result);
    } catch (e) {
      setError('Failed to get guidance. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>AI-Powered Legal Information</CardTitle>
        <CardDescription>
          Describe your situation below to receive AI-generated information about your potential rights, recommended actions, and local support resources. This is not legal advice.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Describe the incident here..."
          rows={5}
        />
         {error && <p className="text-sm text-destructive">{error}</p>}
        {guidance && (
          <Alert>
            <AlertTitle className="flex items-center gap-2">
              <Gavel />
              Your Legal Guidance
            </AlertTitle>
            <AlertDescription className="mt-4 space-y-4">
              <div>
                <h4 className="font-semibold">Your Potential Rights:</h4>
                <p className="whitespace-pre-wrap">{guidance.rights}</p>
              </div>
              <div>
                <h4 className="font-semibold">Recommended Actions:</h4>
                <p className="whitespace-pre-wrap">{guidance.actions}</p>
              </div>
              <div>
                <h4 className="font-semibold">Local Help & Resources:</h4>
                <p className="whitespace-pre-wrap">{guidance.localHelp}</p>
              </div>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
       <CardFooter>
        <Button onClick={getGuidanceAction} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Get Guidance
        </Button>
      </CardFooter>
    </Card>
  );
}
