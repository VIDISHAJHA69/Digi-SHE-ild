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
