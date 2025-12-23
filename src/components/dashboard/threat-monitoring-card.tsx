'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  detectThreats,
  type ThreatDetectionOutput,
} from '@/ai/flows/threat-detection-flow';
import { AlertTriangle, ShieldAlert, Loader2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';

const ThreatIcon = ({ level }: { level: string }) => {
  switch (level.toLowerCase()) {
    case 'high':
      return <AlertTriangle className="h-5 w-5 text-destructive" />;
    case 'medium':
      return <AlertTriangle className="h-5 w-5 text-accent" />;
    default:
      return <ShieldAlert className="h-5 w-5 text-muted-foreground" />;
  }
};

const getThreatBadgeVariant = (level: string) => {
  switch (level.toLowerCase()) {
    case 'high':
      return 'destructive';
    case 'medium':
      return 'secondary';
    default:
      return 'default';
  }
};

export default function ThreatMonitoringCard() {
  const [threats, setThreats] = useState<ThreatDetectionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [textToAnalyze, setTextToAnalyze] = useState(
    'A user sent me a message saying "I will find you". Another user is cloning my profile picture and name.'
  );

  async function analyzeContentAction() {
    if (!textToAnalyze.trim()) {
      setError('Please enter some content to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setThreats(null);
    try {
      const result = await detectThreats({ content: textToAnalyze });
      setThreats(result);
    } catch (e) {
      setError('Failed to analyze content. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <ShieldAlert className="h-6 w-6 text-primary" />
          Intelligent Threat Detection
        </CardTitle>
        <CardDescription>
          AI-powered analysis to identify harmful language, harassment patterns,
          and coordinated attacks in real time.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Textarea
            value={textToAnalyze}
            onChange={(e) => setTextToAnalyze(e.target.value)}
            placeholder="Paste content here to analyze for threats..."
            rows={4}
            className="mb-2"
          />
          <Button onClick={analyzeContentAction} disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Analyze Content
          </Button>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        {threats?.threats && threats.threats.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Analysis Results:</h3>
            {threats.threats.map((threat, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-3 bg-secondary/50 rounded-lg"
              >
                <ThreatIcon level={threat.riskLevel} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium">{threat.threatType}</p>
                    <Badge variant={getThreatBadgeVariant(threat.riskLevel)}>
                      {threat.riskLevel}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {threat.details}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  Action
                </Button>
              </div>
            ))}
          </div>
        )}
         {threats && threats.threats.length === 0 && (
           <div className="text-center p-4 bg-secondary/50 rounded-lg">
            <ShieldAlert className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <p className="text-sm font-medium">No Threats Detected</p>
            <p className="text-xs text-muted-foreground">The analyzed content appears to be safe.</p>
           </div>
        )}
      </CardContent>
    </Card>
  );
}
