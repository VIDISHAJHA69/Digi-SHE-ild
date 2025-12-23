'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockIncidents } from '@/lib/incidents';

const statusVariantMap = {
  'In Progress': 'default',
  Resolved: 'secondary',
  Reported: 'outline',
  Closed: 'destructive',
};

export default function IncidentDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Incident Dashboard
        </h1>
        <Link href="/reporting">
          <Button variant="destructive">
            <PlusCircle className="mr-2 h-4 w-4" />
            Report New Incident
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Reported Incidents</CardTitle>
          <CardDescription>
            Track the status and progress of your reports.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Incident ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date Reported</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockIncidents.map((incident) => (
                <TableRow key={incident.id}>
                  <TableCell className="font-medium">{incident.id}</TableCell>
                  <TableCell>{incident.type}</TableCell>
                  <TableCell>{incident.platform}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        statusVariantMap[
                          incident.status as keyof typeof statusVariantMap
                        ] as any
                      }
                    >
                      {incident.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{incident.dateReported}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
