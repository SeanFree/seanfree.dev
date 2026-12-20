import type { ProjectItem } from '../projects'

export const statusColor: Record<ProjectItem['status'], string> = {
  LIVE: 'bg-primary-strong',
  PLANNING: 'bg-secondary-strong',
  DESIGN: 'bg-success-strong',
}
