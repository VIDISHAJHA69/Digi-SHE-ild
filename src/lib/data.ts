import type { Threat, Evidence } from './types';

export const mockThreats: Threat[] = [
  {
    id: '1',
    description: 'A user has sent you a message containing suspicious language.',
    level: 'medium',
    timestamp: '2 mins ago',
  },
  {
    id: '2',
    description: 'Potential impersonation account detected: @user_clone_123.',
    level: 'high',
    timestamp: '1 hour ago',
  },
  {
    id: '3',
    description: 'A comment on your post has been flagged for harassment.',
    level: 'medium',
    timestamp: '3 hours ago',
  },
];

export const mockEvidence: Evidence[] = [
  {
    id: 'EV001',
    type: 'Screenshot',
    platform: 'Twitter',
    date: '2023-10-26',
    status: 'Secured',
    notes: 'Screenshot of a harassing tweet.',
  },
  {
    id: 'EV002',
    type: 'Screen Recording',
    platform: 'Instagram',
    date: '2023-10-25',
    status: 'Secured',
    notes: 'Recording of abusive direct messages.',
  },
  {
    id: 'EV003',
    type: 'Screenshot',
    platform: 'Facebook',
    date: '2023-10-24',
    status: 'In Progress',
    notes: 'Image of a fake profile.',
  },
  {
    id: 'EV004',
    type: 'Metadata',
    platform: 'WhatsApp',
    date: '2023-10-23',
    status: 'Secured',
    notes: 'Timestamp and IP data of a threat.',
  },
  {
    id: 'EV005',
    type: 'Screenshot',
    platform: 'TikTok',
    date: '2023-10-22',
    status: 'Secured',
    notes: 'Hate speech in comment section.',
  },
];
