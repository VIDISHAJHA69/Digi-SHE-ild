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
import { Button } from '@/components/ui/button';
import { mockEvidence } from '@/lib/data';
import { MoreHorizontal, FileImage, Video, FileJson } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

const EvidenceIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'Screenshot':
      return <FileImage className="h-4 w-4 text-muted-foreground" />;
    case 'Screen Recording':
      return <Video className="h-4 w-4 text-muted-foreground" />;
    case 'Metadata':
      return <FileJson className="h-4 w-4 text-muted-foreground" />;
    default:
      return null;
  }
};

export default function EvidenceList() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Vault Contents</CardTitle>
        <CardDescription>
          A log of all automatically captured and stored evidence.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Evidence ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockEvidence.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono text-xs">{item.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <EvidenceIcon type={item.type} />
                      <span>{item.type}</span>
                    </div>
                  </TableCell>
                  <TableCell>{item.platform}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.status === 'Secured' ? 'default' : 'secondary'
                      }
                      className={item.status === 'Secured' ? 'bg-green-600/20 text-green-700 border-green-600/30' : ''}
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Download</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
