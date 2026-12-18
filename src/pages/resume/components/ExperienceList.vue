<script setup lang="ts">
import Card from '@/components/ui/Card/Card.vue'
import ExperienceCard, { type ExperienceItem } from './ExperienceCard.vue'
import ConsoleLabel from '@/components/ui/ConsoleLabel/ConsoleLabel.vue'

const items: ExperienceItem[] = [
  {
    companyName: 'Rialtic',
    position: 'Senior SWE',
    dateStart: 'June 2025',
    dateEnd: 'Present',
    url: 'https://rialtic.io',
    notes: [
      'Maintained NX monorepo housing internal and external apps built with Nuxt, Vue, and TypeScript',
      'Contributed to core policy management API built with Node and NestJS',
      'Collaborated with engines team to architect interactive policy engine visualization using VueFlow',
      'Managed weekly production deployments with GitLab CI and Cloudflare',
      'Integrated Storybook with internal custom UI component library in collaboration with UX team',
      'Architected solution for processing policy documents to embed text using OCRmyPDF with Python',
    ],
  },
  {
    companyName: 'JumpCloud',
    position: 'SWE III → Senior SWE',
    dateStart: 'Sep 2021',
    dateEnd: 'May 2025',
    url: 'https://jumpcloud.com/',
    notes: [
      'Contributed to multiple UI projects built with Vue, React, and TypeScript',
      'Lead engineer for a new iteration of internal design system, collaborated closely with UX to ensure scalability and reusability across projects',
      'Planned and developed design token library using TailwindCSS and TypeScript',
      'Developed a design system documentation site using Storybook and TypeScript with automated deployments to GitHub Pages using custom GitHub Actions',
      'Developed python scripts to catalog legacy components and visualize project dependencies for platform-wide design system migration',
      'Mentored new engineers, developed growth plans, and participated in technical interviews',
      'Oversaw weekly production deployments using AWS (EKS/ECR) and ArgoCD, with monitoring managed by Datadog',
    ],
  },
  {
    companyName: 'Thrive',
    position: 'Fullstack SWE',
    dateStart: 'Jun 2021',
    dateEnd: 'Sep 2021',
    url: 'https://thrivenextgen.com/',
    notes: [
      'Built and maintained SharePoint tenants for clients',
      'Delivered custom UI solutions using SharePoint Framework, React, and TypeScript',
      'Managed service tickets in ServiceNow, meeting client needs in a fast-paced environment',
      'Actively gathered client feedback and delivered iterative feature updates',
      'Developed a custom OKR management app for Microsoft Teams, with real-time streaming updates using WebSockets',
    ],
  },
  {
    companyName: 'Unum',
    position: 'SWE I → SWE II',
    dateStart: 'Apr 2019',
    dateEnd: 'Jun 2021',
    url: 'https://unum.com/',
    notes: [
      'Developed an employer portal with Vue for managing insurance policies',
      'Lead engineer for new React portal application, planning deliverables to successfully meet deadlines',
      'Integrated unit test tooling (Mocha, Sinon, Chai) and maintained testing best practices documentation',
      'Advocated for and integrated ESLint and Prettier, improving code quality and maintainability',
      'Collaborated with the internal accessibility audit team to implement automated accessibility tests using Pa11y',
      'Architected a design token library to enable React and Vue applications to be design system compliant',
      'Contributed to REST services with .NET Framework',
    ],
  },
  {
    companyName: 'Sparq (formerly RSI)',
    position: 'Assoc. Consultant → Consultant',
    dateStart: 'Feb 2017',
    dateEnd: 'Apr 2019',
    url: 'https://teamsparq.com/',
    notes: [
      'Collaborated with multiple remote clients including:',
      'Enterprise Holdings: Internal UI built with AngularJS, Stylus, and Google Maps API',
      'Cars.com: Research and listings UI built with AngularJS, React, and custom UI frameworks',
      'Built and maintained design system libraries, contributing new components and improving existing ones',
      'Developed an ETL pipeline using Node.js to process .tsv data into PostgreSQL',
      'Contributed to Java microservices (Spring Boot, CouchDB) and Node.js API Gateway',
      'Led daily production deployments using Jenkins',
    ],
  },
  {
    companyName: 'OSLA (formerly Alison South Marketing)',
    position: 'Web Dev',
    dateStart: 'Nov 2016',
    dateEnd: 'Feb 2017',
    url: 'https://oslaagency.com/',
    notes: [
      'Maintained web presence for 30 local businesses',
      'Managed client engagement for new WordPress sites from design to development',
      'Developed custom WordPress themes to align with client branding',
      'Designed sites and logos for new clients in Adobe Illustrator and InVision',
    ],
  },
]
</script>

<template>
  <div class="flex flex-col gap-2 md:gap-4">
    <ExperienceCard
      v-for="(item, i) in items"
      :key="item.companyName"
      :item
      :index="items.length - i"
    />
    <Card variant="marker" color="primary">
      <template #header>
        <ConsoleLabel variant="comment">cv::EDUCATION</ConsoleLabel>
      </template>
      <p class="heading-sm text-2xl text-contrast">
        cdASSOCIATE OF APPLIED SCIENCE
      </p>
      <p>AIKEN TECHNICAL COLLEGE // 2014 - 2016</p>
    </Card>
  </div>
</template>
