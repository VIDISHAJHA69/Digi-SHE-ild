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
import { Switch } from '@/components/ui/switch';
import { Separator } from '../ui/separator';

export default function SettingsForm() {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            Update your personal information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" defaultValue="Current User" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue="user@example.com" />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Save Profile</Button>
        </CardFooter>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Choose how you want to be notified.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <Label htmlFor="threat-alerts">Real-time Threat Alerts</Label>
              <p className="text-xs text-muted-foreground">
                Receive instant notifications for high-priority threats.
              </p>
            </div>
            <Switch id="threat-alerts" defaultChecked />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <Label htmlFor="report-updates">Report Status Updates</Label>
              <p className="text-xs text-muted-foreground">
                Get notified when there's an update on your reports.
              </p>
            </div>
            <Switch id="report-updates" defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Privacy & Security</CardTitle>
          <CardDescription>Manage your privacy settings and connected accounts.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
             <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                <Label htmlFor="she-guard-auto">Auto-activate She-Guard</Label>
                <p className="text-xs text-muted-foreground">
                    Automatically enable enhanced protection when high risk is detected.
                </p>
                </div>
                <Switch id="she-guard-auto" defaultChecked />
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                <Label htmlFor="2fa">Two-Factor Authentication (2FA)</Label>
                <p className="text-xs text-muted-foreground">
                    Add an extra layer of security to your account.
                </p>
                </div>
                <Switch id="2fa" />
            </div>
        </CardContent>
         <CardFooter>
          <Button variant="outline">Manage Connected Accounts</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
