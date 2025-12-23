import SettingsForm from '@/components/settings/settings-form';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
       <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <Settings className="h-8 w-8 text-primary"/>
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your account settings, connected platforms, and notification preferences.
        </p>
      </div>
      <SettingsForm />
    </div>
  );
}
