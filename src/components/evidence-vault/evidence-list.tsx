import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockEvidence } from '@/lib/data';
import {
  Download,
  FileImage,
  Video,
  FileJson,
  FileText,
} from 'lucide-react';

const EvidenceIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'Screenshot':
      return <FileImage className="h-6 w-6 text-muted-foreground" />;
    case 'Screen Recording':
    case 'Video':
      return <Video className="h-6 w-6 text-muted-foreground" />;
    case 'Metadata':
      return <FileJson className="h-6 w-6 text-muted-foreground" />;
    case 'Text Log':
      return <FileText className="h-6 w-6 text-muted-foreground" />;
    default:
      return <FileText className="h-6 w-6 text-muted-foreground" />;
  }
};

const getFileName = (type: string, platform: string, id: string): string => {
  const platformName = platform.toLowerCase().split(' ')[0];
  let fileType = 'file';
  if (type === 'Screenshot') fileType = 'screenshot';
  if (type === 'Video' || type === 'Screen Recording') fileType = 'video';
  if (type === 'Text Log') fileType = 'log';

  return `${platformName}_${fileType}_${id.split('-')[1]}.png`;
};

export default function EvidenceList() {
  const evidenceWithFileNames = [
    {
        ...mockEvidence[0],
        fileName: 'twitter_threat_1.png'
    },
    {
        ...mockEvidence[1],
        fileName: 'facebook_hatespeech.png'
    },
     {
        ...mockEvidence[2],
        fileName: 'insta_impersonation.png'
    },
    {
        ...mockEvidence[3],
        fileName: 'youtube_threat_comment.png'
    },
     {
        ...mockEvidence[4],
        fileName: 'twitter_dms_log.txt',
        type: 'Text Log',
        incidentId: 'GN-001',
        date: '7/20/2024, 10:28:00 AM'
    },
     {
        ...mockEvidence[5],
        fileName: 'stalker_comments_reel.mp4',
        type: 'Video',
        incidentId: 'GN-004',
        date: '6/15/2024, 6:40:00 PM'
    },
  ]


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {evidenceWithFileNames.map((item, index) => (
        <Card key={item.id} className="shadow-lg">
          <CardContent className="p-4 flex flex-col items-start gap-3">
            <div className="flex items-start gap-4 w-full">
              <EvidenceIcon type={item.type} />
              <div className="flex-1">
                <p className="font-medium text-sm break-all">
                  {item.fileName}
                </p>
                <p className="text-xs text-muted-foreground">{item.type}</p>
              </div>
            </div>
            <div className="text-xs text-muted-foreground space-y-1 pl-10">
              <p>
                Incident ID: <span className="font-semibold text-foreground">{item.incidentId || `GN-00${index + 1}`}</span>
              </p>
              <p>
                Captured: <span className="font-semibold text-foreground">{item.date}</span>
              </p>
            </div>
            <Button variant="outline" className="w-full mt-2 self-end">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
