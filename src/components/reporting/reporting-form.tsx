'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import {
  Upload,
  FileText,
  Send,
  AlertTriangle,
  ShieldCheck,
  Heart,
  Gavel,
  Loader2,
  Sparkles,
  Phone,
} from 'lucide-react';
import { useState, useCallback } from 'react';
import {
  getLegalGuidance,
  type LegalGuidanceOutput,
  type LocalHelpResource,
} from '@/ai/flows/legal-guidance-flow';
import {
  generateComplaint,
  type ComplaintGeneratorOutput,
} from '@/ai/flows/complaint-generator-flow';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const abuseTypes = [
  'Harassment',
  'Hate Speech',
  'Impersonation',
  'Threats',
  'Cyberbullying',
  'Other',
];
const platforms = [
  'Twitter / X',
  'Facebook',
  'Instagram',
  'TikTok',
  'WhatsApp',
  'Other',
];

const renderLocalHelp = (resources: LocalHelpResource[]) => {
  if (!resources || resources.length === 0) {
    return <p>No local help resources available at this time.</p>;
  }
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
              {resource.phone}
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

export default function ReportingForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    platform: '',
    abuseType: '',
    details: '',
    link: '',
    evidenceName: '',
  });

  const [guidance, setGuidance] = useState<LegalGuidanceOutput | null>(null);
  const [complaint, setComplaint] = useState<ComplaintGeneratorOutput | null>(null);
  const [isGuidanceLoading, setIsGuidanceLoading] = useState(false);
  const [isComplaintLoading, setIsComplaintLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('step1');


  const handleReport = (authority: string) => {
    toast({
      title: 'Report Submitted',
      description: `Your complaint has been sent to ${authority}.`,
    });
  };

  const getGuidanceAction = useCallback(async () => {
    const incidentInfo = complaint?.complaintDraft || formData.details;
    if (!incidentInfo) {
        setError("Please provide incident details for legal guidance.");
        return;
    }
    setIsGuidanceLoading(true);
    setError(null);
    setGuidance(null);
    try {
      const result = await getLegalGuidance({
        incidentDetails: incidentInfo,
      });
      setGuidance(result);
    } catch (e) {
      setError('Failed to get legal guidance. Please try again.');
      console.error(e);
    } finally {
      setIsGuidanceLoading(false);
    }
  }, [complaint, formData.details]);

  const generateComplaintAction = useCallback(async () => {
     if (!formData.details) {
        setError("Please provide incident details to generate a complaint.");
        return;
    }
    setIsComplaintLoading(true);
    setError(null);
    setComplaint(null);
    try {
      const result = await generateComplaint(formData);
      setComplaint(result);
    } catch (e) {
      setError('Failed to generate complaint. Please try again.');
      console.error(e);
    } finally {
      setIsComplaintLoading(false);
    }
  }, [formData]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === 'step3' && !complaint && !isComplaintLoading) {
        generateComplaintAction();
    }
    if (value === 'step4' && !guidance && !isGuidanceLoading) {
        getGuidanceAction();
    }
  }


  return (
    <Card className="shadow-lg">
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <CardHeader>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="step1">Step 1: Incident</TabsTrigger>
            <TabsTrigger value="step2">Step 2: Evidence</TabsTrigger>
            <TabsTrigger value="step3">Step 3: Complaint</TabsTrigger>
            <TabsTrigger value="step4">Step 4: Guidance</TabsTrigger>
            <TabsTrigger value="step5">Step 5: Submit</TabsTrigger>
          </TabsList>
        </CardHeader>

        <TabsContent value="step1">
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select
                  onValueChange={(v) => setFormData({ ...formData, platform: v })}
                >
                  <SelectTrigger id="platform">
                    <SelectValue placeholder="Select a platform" />
                  </SelectTrigger>
                  <SelectContent>
                    {platforms.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="abuse-type">Type of Abuse</Label>
                <Select
                  onValueChange={(v) =>
                    setFormData({ ...formData, abuseType: v })
                  }
                >
                  <SelectTrigger id="abuse-type">
                    <SelectValue placeholder="Select abuse type" />
                  </SelectTrigger>
                  <SelectContent>
                    {abuseTypes.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="link">Link to Content/Profile</Label>
              <Input
                id="link"
                placeholder="https://..."
                onChange={(e) =>
                  setFormData({ ...formData, link: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="details">Details of Incident</Label>
              <Textarea
                id="details"
                placeholder="Describe what happened..."
                rows={5}
                onChange={(e) =>
                  setFormData({ ...formData, details: e.target.value })
                }
              />
            </div>
          </CardContent>
           <CardFooter>
            <Button onClick={() => setActiveTab('step2')}>Next Step: Evidence</Button>
          </CardFooter>
        </TabsContent>

        <TabsContent value="step2">
          <CardContent className="text-center space-y-4 p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="mt-2 text-lg font-medium">Upload Evidence</h3>
            <p className="text-sm text-muted-foreground">
              Attach screenshots, recordings, or other files.
            </p>
            <Button variant="outline" asChild>
              <Label htmlFor="evidence-upload">
                {formData.evidenceName || 'Select File'}
              </Label>
            </Button>
            <Input
              id="evidence-upload"
              type="file"
              className="sr-only"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  evidenceName: e.target.files?.[0].name || '',
                })
              }
            />
            <p className="text-xs text-muted-foreground">
              Your evidence will be encrypted and stored in the vault.
            </p>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={() => setActiveTab('step1')}>Previous</Button>
            <Button onClick={() => setActiveTab('step3')}>Next Step: Review Complaint</Button>
          </CardFooter>
        </TabsContent>

        <TabsContent value="step3">
          <CardHeader>
            <CardTitle>AI-Generated Complaint</CardTitle>
            <CardDescription>Our AI has drafted a formal complaint based on the information you provided. Review and edit if needed.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {isComplaintLoading && <div className="flex items-center justify-center h-full p-8"><Loader2 className="h-8 w-8 animate-spin" /> <span className="ml-2">Generating Complaint...</span></div>}
              {error && !isComplaintLoading && <p className="text-sm text-destructive p-4">{error}</p>}
              {complaint && (
                <>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm font-semibold">Complaint Draft</span>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg border h-64 overflow-y-auto">
                    <pre className="text-sm whitespace-pre-wrap font-body">
                        {complaint.complaintDraft}
                    </pre>
                </div>
                <p className="text-xs text-muted-foreground">
                This standardized complaint is ready for submission to platforms or authorities.
                </p>
                </>
              )}
               {!complaint && !isComplaintLoading && (
                <div className="text-center p-8">
                    <Button onClick={generateComplaintAction}>
                        <Sparkles className="mr-2 h-4 w-4"/>
                        Generate Complaint
                    </Button>
                </div>
            )}
          </CardContent>
           <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={() => setActiveTab('step2')}>Previous</Button>
            <Button onClick={() => setActiveTab('step4')}>Next Step: Get Guidance</Button>
          </CardFooter>
        </TabsContent>

        <TabsContent value="step4">
          <CardHeader>
            <CardTitle>In-App Legal Guidance</CardTitle>
            <CardDescription>Understand your rights and the next steps you can take with AI-powered legal information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isGuidanceLoading && <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /> <span className="ml-2">Getting guidance...</span></div>}
            {error && !isGuidanceLoading && <p className="text-sm text-destructive p-4">{error}</p>}
            {guidance ? (
              <Alert>
                <AlertTitle className="flex items-center gap-2">
                    <Gavel/>
                  AI Legal Guidance
                </AlertTitle>
                <AlertDescription className="mt-2 space-y-4">
                  <div>
                    <h4 className="font-semibold">Local Help & Resources:</h4>
                    <div className="whitespace-pre-wrap">{renderLocalHelp(guidance.localHelp)}</div>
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
            ) : (
              !isGuidanceLoading && (
                <div className="text-center text-muted-foreground p-8">
                    <Button onClick={getGuidanceAction} disabled={!complaint}>
                         <Sparkles className="mr-2 h-4 w-4"/>
                        Get AI Legal Guidance
                    </Button>
                     <p className="text-xs mt-2">First, generate a complaint draft in the previous step.</p>
                </div>
              )
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={() => setActiveTab('step3')}>Previous</Button>
            <Button onClick={() => setActiveTab('step5')}>Next Step: Submit</Button>
          </CardFooter>
        </TabsContent>

        <TabsContent value="step5">
          <CardHeader>
            <CardTitle>One-Tap Reporting & Support</CardTitle>
            <CardDescription>
              Submit your generated complaint directly to the relevant
              platforms, authorities, and support organizations.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              size="lg"
              className="w-full h-auto py-4 flex flex-col gap-1"
              onClick={() => handleReport(formData.platform)}
            >
              <Send className="h-5 w-5" />
              <span>Report to {formData.platform || 'Platform'}</span>
              <span className="text-xs font-normal opacity-80">
                Submit to content moderation
              </span>
            </Button>
            <Button
              size="lg"
              variant="destructive"
              className="w-full h-auto py-4 flex flex-col gap-1"
              onClick={() => handleReport('Cybercrime Authorities')}
            >
              <AlertTriangle className="h-5 w-5" />
              <span>Report to Authorities</span>
              <span className="text-xs font-normal opacity-80">
                Submit to law enforcement
              </span>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="w-full h-auto py-4 flex flex-col gap-1"
              onClick={() => handleReport('Digi SHE-ild Team')}
            >
              <ShieldCheck className="h-5 w-5" />
              <span>Report to Digi SHE-ild</span>
              <span className="text-xs font-normal opacity-80">
                For internal review & support
              </span>
            </Button>
             <Button
              size="lg"
              variant="outline"
              className="w-full h-auto py-4 flex flex-col gap-1"
              onClick={() => handleReport('a Support NGO')}
            >
              <Heart className="h-5 w-5" />
              <span>Contact Support NGO</span>
              <span className="text-xs font-normal opacity-80">
                Connect with a partner organization
              </span>
            </Button>
          </CardContent>
           <CardFooter className="mt-4">
            <Button variant="outline" onClick={() => setActiveTab('step4')}>Previous</Button>
          </CardFooter>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
