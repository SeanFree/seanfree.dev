import type { ProjectItem } from './ProjectsList.vue'

export const statusColor: Record<ProjectItem['status'], string> = {
  LIVE: 'bg-primary-strong',
  PLANNING: 'bg-secondary-strong',
  DESIGN: 'bg-success-strong',
}
