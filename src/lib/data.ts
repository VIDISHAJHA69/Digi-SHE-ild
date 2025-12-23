export type Threat = {
  id: string;
  description: string;
  level: 'high' | 'medium' | 'low';
  timestamp: string;
};

export type Evidence = {
  id: string;
  type: string;
  platform: string;
  date: string;
  status: 'Secured' | 'In Progress';
  notes: string;
  incidentId?: string;
  fileName?: string;
};

export const mockEvidence: Evidence[] = [
  {
    id: 'EV001',
    type: 'Screenshot',
    platform: 'Twitter / X',
    date: '7/20/2024, 10:25:00 AM',
    status: 'Secured',
    notes: 'Screenshot of a tweet containing a direct threat of violence.',
    incidentId: 'GN-001',
  },
  {
    id: 'EV002',
    type: 'Screenshot',
    platform: 'Facebook',
    date: '7/19/2024, 2:55:00 PM',
    status: 'Secured',
    notes:
      'Video recording of a user sending repeated, harassing direct messages.',
    incidentId: 'GN-002',
  },
  {
    id: 'EV003',
    type: 'Screenshot',
    platform: 'Instagram',
    date: '7/21/2024, 8:50:00 AM',
    status: 'Secured',
    notes:
      'Image of a comment thread showing coordinated cyberbullying by multiple users.',
    incidentId: 'GN-003',
  },
  {
    id: 'EV004',
    type: 'Screenshot',
    platform: 'YouTube',
    date: '7/22/2024, 11:18:00 AM',
    status: 'Secured',
    notes:
      'Exported message data including timestamps and sender information of a scam attempt.',
    incidentId: 'GN-005',
  },
  {
    id: 'EV005',
    type: 'Text Log',
    platform: 'Twitter / X',
    date: '2023-10-22',
    status: 'Secured',
    notes: 'A comment containing severe hate speech and racist remarks.',
  },
  {
    id: 'EV006',
    type: 'Video',
    platform: 'TikTok',
    date: '2023-10-21',
    status: 'Secured',
    notes:
      'Doxing: A user posting private information of another user without consent.',
  },
];
