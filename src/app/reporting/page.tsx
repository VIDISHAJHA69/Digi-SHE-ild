import ReportingForm from '@/components/reporting/reporting-form';

export default function ReportingPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Create a New Report
        </h1>
        <p className="text-muted-foreground mt-1">
          Follow the steps below to report an incident of cyber abuse.
        </p>
      </div>
      <ReportingForm />
    </div>
  );
}
