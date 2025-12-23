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
import { Upload, FileText, Send, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

const abuseTypes = [
  'Harassment',
  'Hate Speech',
  'Impersonation',
  'Threats',
  'Cyberbullying',
  'Other',
];
const platforms = ['Twitter / X', 'Facebook', 'Instagram', 'TikTok', 'WhatsApp', 'Other'];

export default function ReportingForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    platform: '',
    abuseType: '',
    details: '',
    link: '',
    evidenceName: '',
  });

  const generatedComplaint = `INCIDENT REPORT
Platform: ${formData.platform || '[Not Specified]'}
Type of Abuse: ${formData.abuseType || '[Not Specified]'}
Link to Incident: ${formData.link || '[Not Provided]'}
---
DETAILS:
${formData.details || '[No details provided]'}
---
Evidence attached: ${formData.evidenceName || 'None'}`;

  const handleReport = (authority: string) => {
    toast({
      title: 'Report Submitted',
      description: `Your complaint has been sent to ${authority}.`,
    });
  };

  return (
    <Card className="shadow-lg">
      <Tabs defaultValue="step1" className="w-full">
        <CardHeader>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="step1">Step 1: Incident</TabsTrigger>
            <TabsTrigger value="step2">Step 2: Evidence</TabsTrigger>
            <TabsTrigger value="step3">Step 3: Review</TabsTrigger>
            <TabsTrigger value="step4">Step 4: Submit</TabsTrigger>
          </TabsList>
        </CardHeader>

        <TabsContent value="step1">
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="platform">Platform</Label>
                <Select onValueChange={(v) => setFormData({ ...formData, platform: v })}>
                  <SelectTrigger id="platform">
                    <SelectValue placeholder="Select a platform" />
                  </SelectTrigger>
                  <SelectContent>
                    {platforms.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="abuse-type">Type of Abuse</Label>
                <Select onValueChange={(v) => setFormData({ ...formData, abuseType: v })}>
                  <SelectTrigger id="abuse-type">
                    <SelectValue placeholder="Select abuse type" />
                  </SelectTrigger>
                  <SelectContent>
                    {abuseTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="link">Link to Content/Profile</Label>
              <Input id="link" placeholder="https://..." onChange={(e) => setFormData({ ...formData, link: e.target.value })}/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="details">Details of Incident</Label>
              <Textarea id="details" placeholder="Describe what happened..." rows={5} onChange={(e) => setFormData({ ...formData, details: e.target.value })}/>
            </div>
          </CardContent>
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
            <Input id="evidence-upload" type="file" className="sr-only" onChange={(e) => setFormData({...formData, evidenceName: e.target.files?.[0].name || ''})} />
            <p className="text-xs text-muted-foreground">
              Your evidence will be encrypted and stored in the vault.
            </p>
          </CardContent>
        </TabsContent>

        <TabsContent value="step3">
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span className="text-sm font-semibold">Generated Complaint</span>
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg border h-64 overflow-y-auto">
              <pre className="text-sm whitespace-pre-wrap font-body">
                {generatedComplaint}
              </pre>
            </div>
            <p className="text-xs text-muted-foreground">
              This standardized complaint is ready for submission.
            </p>
          </CardContent>
        </TabsContent>
        
        <TabsContent value="step4">
            <CardHeader>
                <CardTitle>One-Tap Reporting</CardTitle>
                <CardDescription>Submit your generated complaint directly to the relevant platforms and authorities.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button size="lg" className="w-full h-auto py-4 flex flex-col gap-1" onClick={() => handleReport(formData.platform)}>
                    <Send className="h-5 w-5" />
                    <span>Report to {formData.platform || 'Platform'}</span>
                    <span className="text-xs font-normal opacity-80">Submit to content moderation</span>
                </Button>
                <Button size="lg" variant="destructive" className="w-full h-auto py-4 flex flex-col gap-1" onClick={() => handleReport('Cybercrime Authorities')}>
                    <AlertTriangle className="h-5 w-5" />
                    <span>Report to Authorities</span>
                    <span className="text-xs font-normal opacity-80">Submit to law enforcement</span>
                </Button>
                 <Button size="lg" variant="secondary" className="w-full h-auto py-4 flex flex-col gap-1" onClick={() => handleReport('CyberSafe Central Team')}>
                    <ShieldCheck className="h-5 w-5" />
                    <span>Report to CyberSafe</span>
                    <span className="text-xs font-normal opacity-80">For internal review & support</span>
                </Button>
            </CardContent>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
