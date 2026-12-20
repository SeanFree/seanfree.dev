import type { ProjectItem } from '../projects'

export const statusColor: Record<ProjectItem['status'], string> = {
  DESIGN: 'bg-success-strong',
  LIVE: 'bg-primary-strong',
  PLANNING: 'bg-secondary-strong',
}
