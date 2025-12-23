'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  getLegalGuidance,
  type LegalGuidanceOutput,
  type LocalHelpResource,
} from '@/ai/flows/legal-guidance-flow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Gavel, Sparkles, Phone, RotateCw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '../ui/card';

const renderLocalHelp = (resources: LocalHelpResource[]) => {
  return (
    <ul className="space-y-2">
      {resources.map((resource, index) => (
        <li key={index} className="text-sm">
          <span className="font-semibold">{resource.name}:</span>
          {resource.phone && (
            <a
              href={`tel:${resource.phone}`}
              className="ml-2 inline-flex items-center gap-1 text-primary hover:underline"
            >
              <Phone className="h-3 w-3" />
              {resource.phone} (Tap to call)
            </a>
          )}
          {resource.website && (
            <a
              href={resource.website}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 text-primary hover:underline"
            >
              Website
            </a>
          )}
        </li>
      ))}
    </ul>
  );
};

export default function LegalGuidance() {
  const [guidance, setGuidance] = useState<LegalGuidanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Start loading on mount
  const [error, setError] = useState<string | null>(null);
  const [userInput, setUserInput] = useState(
    'I am being harassed online with threatening messages.'
  );

  const getGuidanceAction = useCallback(async () => {
    if (!userInput.trim()) {
      setError('Please describe your situation to get legal guidance.');
      return;
    }
    setIsLoading(true);
    setError(null);
    if (!guidance) {
      // Don't clear previous guidance if we're just refreshing
      setGuidance(null);
    }
    try {
      const result = await getLegalGuidance({ incidentDetails: userInput });
      setGuidance(result);
    } catch (e) {
      setError('Failed to get guidance. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [userInput, guidance]);

  useEffect(() => {
    getGuidanceAction();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>AI-Powered Legal Information</CardTitle>
        <CardDescription>
          Describe your situation below to receive AI-generated information
          about your potential rights, recommended actions, and local support
          resources. This is not legal advice.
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
        {isLoading && (
          <div className="flex justify-center items-center p-8">
            <Loader2 className="mr-2 h-8 w-8 animate-spin" />
            <span>Generating Guidance...</span>
          </div>
        )}
        {guidance && !isLoading && (
          <Alert>
            <AlertTitle className="flex items-center gap-2">
              <Gavel />
              Your Legal Guidance
            </AlertTitle>
            <AlertDescription className="mt-4 space-y-4">
              <div>
                <h4 className="font-semibold">Local Help & Resources:</h4>
                <div className="whitespace-pre-wrap">
                  {renderLocalHelp(guidance.localHelp)}
                </div>
              </div>
              <div>
                <h4 className="font-semibold">Your Potential Rights:</h4>
                <p className="whitespace-pre-wrap">{guidance.rights}</p>
              </div>
              <div>
                <h4 className="font-semibold">Recommended Actions:</h4>
                <p className="whitespace-pre-wrap">{guidance.actions}</p>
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
            <RotateCw className="mr-2 h-4 w-4" />
          )}
          Refresh Guidance
        </Button>
      </CardFooter>
    </Card>
  );
}
