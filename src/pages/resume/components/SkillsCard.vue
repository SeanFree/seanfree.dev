<script setup lang="ts">
import Card from '@/components/ui/Card/Card.vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'

type SkillItem = {
  label: string
  labelClass: string
  values: string[]
}

const skillItems: SkillItem[] = [
  {
    label: 'FRONTEND',
    labelClass: 'text-primary-strong',
    values: ['Vue', 'React', 'TypeScript', 'Tailwind', 'SCSS'],
  },
  {
    label: 'BACKEND',
    labelClass: 'text-secondary-strong',
    values: ['Node.js', 'Golang', 'Java'],
  },
  {
    label: 'DATABASE',
    labelClass: 'text-info-strong',
    values: ['PostgreSQL', 'SQL Server', 'Mongo'],
  },
  {
    label: 'GRAPHICS',
    labelClass: 'text-success-strong',
    values: ['WebGL', 'GLSL', 'Three.js'],
  },
  {
    label: 'DEPLOYMENTS',
    labelClass: 'text-danger-strong',
    values: [
      'AWS',
      'Cloudflare',
      'GitHub Actions',
      'GitLab CI',
      'Docker',
      'ArgoCD',
    ],
  },
  {
    label: 'TESTING',
    labelClass: 'text-warning-strong',
    values: ['Vitest', 'Jest', 'Mocha', 'Jasmine', 'Playwright', 'Cypress'],
  },
]
</script>

<template>
  <Card variant="ghost" color="primary" compact>
    <template #header>
      <ConsoleLabel variant="comment">cv::SKILLS</ConsoleLabel>
    </template>
    <dl class="flex flex-col gap-4 font-mono">
      <div
        v-for="{ label, labelClass, values } in skillItems"
        :key="label"
        class="flex flex-col gap-2"
      >
        <dt :class="labelClass">{{ label }}</dt>
        <dd class="flex flex-wrap gap-1 md:gap-2">
          <span
            v-for="value in values"
            :key="value"
            class="border-2 border-neutral bg-neutral-softer px-2 py-1 text-xs
              text-contrast md:text-sm"
          >
            {{ value }}
          </span>
        </dd>
      </div>
    </dl>
  </Card>
</template>
