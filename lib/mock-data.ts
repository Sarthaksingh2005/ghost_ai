export type ProjectRole = 'owner' | 'editor' | 'viewer';

export interface Project {
  id: string;
  name: string;
  slug: string;
  role: ProjectRole;
}

export const mockProjects: Project[] = [
  { id: '1', name: 'Microservices Auth', slug: 'microservices-auth', role: 'owner' },
  { id: '2', name: 'Frontend Refactor', slug: 'frontend-refactor', role: 'owner' },
  { id: '3', name: 'Database Migration', slug: 'database-migration', role: 'editor' },
  { id: '4', name: 'Analytics Dashboard', slug: 'analytics-dashboard', role: 'viewer' },
];
