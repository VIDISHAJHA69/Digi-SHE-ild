export type Incident = {
  id: string;
  type: string;
  platform: string;
  status: 'In Progress' | 'Resolved' | 'Reported' | 'Closed';
  dateReported: string;
};

export const mockIncidents: Incident[] = [
  {
    id: 'GN-001',
    type: 'Harassment',
    platform: 'Twitter',
    status: 'In Progress',
    dateReported: '7/20/2024',
  },
  {
    id: 'GN-002',
    type: 'Hate Speech',
    platform: 'Facebook',
    status: 'Resolved',
    dateReported: '7/19/2024',
  },
  {
    id: 'GN-003',
    type: 'Impersonation',
    platform: 'Instagram',
    status: 'Reported',
    dateReported: '7/21/2024',
  },
  {
    id: 'GN-004',
    type: 'Stalking',
    platform: 'TikTok',
    status: 'Closed',
    dateReported: '6/15/2024',
  },
  {
    id: 'GN-005',
    type: 'Threats',
    platform: 'YouTube',
    status: 'In Progress',
    dateReported: '7/22/2024',
  },
];
