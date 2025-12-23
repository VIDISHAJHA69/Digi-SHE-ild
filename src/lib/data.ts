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
};

export const mockEvidence: Evidence[] = [
  {
    id: 'EV001',
    type: 'Screenshot',
    platform: 'Twitter / X',
    date: '2023-10-26',
    status: 'Secured',
    notes: 'Screenshot of a tweet containing a direct threat of violence.',
  },
  {
    id: 'EV002',
    type: 'Screen Recording',
    platform: 'Instagram',
    date: '2023-10-25',
    status: 'Secured',
    notes:
      'Video recording of a user sending repeated, harassing direct messages.',
  },
  {
    id: 'EV003',
    type: 'Screenshot',
    platform: 'Facebook',
    date: '2023-10-24',
    status: 'Secured',
    notes:
      'Image of a comment thread showing coordinated cyberbullying by multiple users.',
  },
  {
    id: 'EV004',
    type: 'Metadata (JSON)',
    platform: 'WhatsApp',
    date: '2023-10-23',
    status: 'Secured',
    notes:
      'Exported message data including timestamps and sender information of a scam attempt.',
  },
  {
    id: 'EV005',
    type: 'Screenshot',
    platform: 'TikTok',
    date: '2023-10-22',
    status: 'Secured',
    notes: 'A comment containing severe hate speech and racist remarks.',
  },
  {
    id: 'EV006',
    type: 'Screenshot',
    platform: 'Discord',
    date: '2023-10-21',
    status: 'Secured',
    notes: 'Doxing: A user posting private information of another user without consent.',
  },
];
