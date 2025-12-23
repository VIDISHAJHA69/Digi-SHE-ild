import ReportingForm from '@/components/reporting/reporting-form';

export default function ReportingPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Report an Incident
        </h1>
        <p className="text-muted-foreground mt-1">
          Report cyber abuse, generate complaints, and get legal guidance.
        </p>
      </div>
      <ReportingForm />
    </div>
  );
}
