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
    <div className="rounded-lg border shadow-lg bg-card text-card-foreground">
      <div className="rounded-lg border-b">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Date</TableHead>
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
                    <span className="text-xs">{item.type}</span>
                  </div>
                </TableCell>
                <TableCell className="text-xs">{item.platform}</TableCell>
                <TableCell className="text-xs">{item.date}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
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
    </div>
  );
}
