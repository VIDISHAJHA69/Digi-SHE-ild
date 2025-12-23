export type Threat = {
  id: string;
  description: string;
  level: 'high' | 'medium' | 'low';
  timestamp: string;
};

export type Evidence = {
  id: string;
  type: 'Screenshot' | 'Screen Recording' | 'Metadata';
  platform: 'Twitter' | 'Facebook' | 'Instagram' | 'WhatsApp' | 'TikTok';
  date: string;
  status: 'Secured' | 'In Progress';
  notes: string;
};
