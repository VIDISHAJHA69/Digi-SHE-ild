'use client';

import { useState } from 'react';
import {
  sheGuardEnhancedProtection,
  type SheGuardEnhancedProtectionOutput,
} from '@/ai/flows/she-guard-enhanced-protection';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';

export default function SheGuardCard() {
  const [protection, setProtection] =
    useState<SheGuardEnhancedProtectionOutput | null>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  async function getSheGuardStatusAction() {
    setIsLoading(true);
    setProtection(null);
    try {
      const result = await sheGuardEnhancedProtection({
        userDescription:
          'A female content creator who often receives unsolicited messages.',
        recentMessages: ['"you look so hot"', '"i know where you live"'],
        isFemale: true,
        isUnderage: false,
      });
      setProtection(result);
      if (result.enhancedProtectionNeeded) {
        setIsEnabled(true);
      } else {
        setIsEnabled(false);
      }
    } catch (error) {
      console.error('Failed to get She-Guard status', error);
      setProtection({
        enhancedProtectionNeeded: false,
        reason: 'Error fetching protection status.',
      });
    } finally {
      setIsLoading(false);
      setHasAnalyzed(true);
    }
  }

  const handleToggle = (checked: boolean) => {
    setIsEnabled(checked);
    // Here you would typically call an API to update the user's settings
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Protection Status</CardTitle>
        <CardDescription>
          Based on our AI analysis, we determine if enhanced protection is
          recommended for your profile.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-6 p-8">
        {!hasAnalyzed && !isLoading && (
          <Button onClick={getSheGuardStatusAction}>
            <Sparkles className="mr-2 h-4 w-4" />
            Analyze My Risk for She-Guard
          </Button>
        )}

        {isLoading && (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Analyzing risk profile...</p>
          </div>
        )}

        {hasAnalyzed && !isLoading && (
          <>
            <div className="flex items-center space-x-4">
              <Switch
                id="she-guard-toggle"
                checked={isEnabled}
                onCheckedChange={handleToggle}
                aria-label="Toggle She-Guard Protection"
                className="data-[state=checked]:bg-primary"
              />
              <Label
                htmlFor="she-guard-toggle"
                className="text-xl font-medium"
              >
                {isEnabled ? 'Protection Active' : 'Protection Inactive'}
              </Label>
            </div>
            <div className="text-center p-4 bg-secondary/50 rounded-lg border max-w-md">
              {protection?.enhancedProtectionNeeded ? (
                <p className="font-semibold text-primary">
                  AI Recommends Activation
                </p>
              ) : (
                <p className="font-semibold text-muted-foreground">
                  Standard Protection is Active
                </p>
              )}
              <p className="text-sm text-muted-foreground mt-1">
                {protection?.reason}
              </p>
            </div>
            <Button variant="outline" onClick={() => setHasAnalyzed(false)}>
              Re-analyze Risk
            </Button>
          </>
        )}
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">
        She-Guard automatically filters harmful content, limits unwanted
        interactions, and provides priority support when enabled. You can
        manage this setting at any time.
      </CardFooter>
    </Card>
  );
}
