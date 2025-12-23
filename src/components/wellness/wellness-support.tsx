'use client';

import { useState } from 'react';
import {
  getWellnessSupport,
  type WellnessSupportOutput,
} from '@/ai/flows/wellness-support-flow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, MessageSquareHeart } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';

export default function WellnessSupport() {
  const [support, setSupport] = useState<WellnessSupportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userInput, setUserInput] = useState(
    "I'm feeling really anxious and overwhelmed after someone posted my private information online."
  );

  async function getSupportAction() {
    if (!userInput.trim()) {
      setError('Please share how you are feeling to get support.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setSupport(null);
    try {
      const result = await getWellnessSupport({ userFeelings: userInput });
      setSupport(result);
    } catch (e) {
      setError('Failed to get support. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Anonymous AI Companion</CardTitle>
        <CardDescription>
          Share what's on your mind in the space below. Our trauma-aware AI
          will provide initial support and resources. This is a safe, private
          space.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="I'm feeling..."
          rows={5}
          className="resize-none"
        />
        <Button onClick={getSupportAction} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Get Support
        </Button>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {isLoading && (
          <div className="flex justify-center items-center p-8">
            <Loader2 className="mr-2 h-8 w-8 animate-spin" />
            <span>Generating Support...</span>
          </div>
        )}
        {support && (
          <Alert>
             <AlertTitle className="flex items-center gap-2">
                <MessageSquareHeart className="h-5 w-5"/>
                A Message of Support
             </AlertTitle>
            <AlertDescription className="mt-4 space-y-4">
              <p className="whitespace-pre-wrap">{support.supportiveMessage}</p>
              <div>
                <h4 className="font-semibold mb-2">Coping Strategies:</h4>
                <p className="whitespace-pre-wrap">{support.copingStrategies}</p>
              </div>
               <div>
                <h4 className="font-semibold mb-2">Further Help:</h4>
                <p className="whitespace-pre-wrap text-xs">{support.resourceLinks}</p>
                 <p className="text-xs text-muted-foreground mt-2">Remember, it's okay to ask for help. These resources are available for you.</p>
              </div>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
