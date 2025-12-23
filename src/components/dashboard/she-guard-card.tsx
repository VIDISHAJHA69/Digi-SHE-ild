'use client';

import { useState, useEffect } from 'react';
import {
  sheGuardEnhancedProtection,
  type SheGuardEnhancedProtectionOutput,
} from '@/ai/flows/she-guard-enhanced-protection';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Loader2, ShieldCheck, ShieldQuestion } from 'lucide-react';

export default function SheGuardCard() {
  const [protection, setProtection] =
    useState<SheGuardEnhancedProtectionOutput | null>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function getSheGuardStatusAction() {
    setIsLoading(true);
    try {
      const result = await sheGuardEnhancedProtection({
        userDescription: 'A female content creator who often receives unsolicited messages.',
        recentMessages: ['"you look so hot"', '"i know where you live"'],
        isFemale: true,
        isUnderage: false,
      });
      setProtection(result);
      // If protection is needed, automatically enable the switch
      if (result.enhancedProtectionNeeded) {
        setIsEnabled(true);
      }
    } catch (error) {
      console.error('Failed to get She-Guard status', error);
      setProtection({
        enhancedProtectionNeeded: false,
        reason: 'Error fetching protection status.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getSheGuardStatusAction();
  }, []);

  const handleToggle = (checked: boolean) => {
    setIsEnabled(checked);
  };
  
  return (
    <Card className="shadow-lg flex flex-col h-full bg-gradient-to-br from-primary/5 via-background to-background">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-primary" />
          She-Guard
        </CardTitle>
        <CardDescription>
          Advanced, risk-based safety for female and underage users.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center items-center gap-4">
        {isLoading ? (
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        ) : (
          <>
            <div className="flex items-center space-x-4">
              <Switch
                id="she-guard-toggle"
                checked={isEnabled}
                onCheckedChange={handleToggle}
                aria-label="Toggle She-Guard Protection"
              />
              <Label htmlFor="she-guard-toggle" className="text-lg font-medium">
                Enhanced Protection
              </Label>
            </div>
            <div className="text-center p-3 bg-background rounded-lg border">
                {protection?.enhancedProtectionNeeded ? (
                     <p className="text-sm text-primary font-semibold">
                     AI recommends activation.
                   </p>
                ) : (
                    <p className="text-sm text-muted-foreground">
                    AI analysis complete.
                  </p>
                )}
              <p className="text-xs text-muted-foreground mt-1">
                {protection?.reason}
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
