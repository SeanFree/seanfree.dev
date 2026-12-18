<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
import CvCard from './components/CvCard.vue'
import ContactCard from './components/ContactCard.vue'
import SkillsCard from './components/SkillsCard.vue'

interface SkillItem {
  icon: string
  title: string
  items: string[]
}

interface ExperienceItem {
  companyName: string
  position: string
  dateStart: string
  dateEnd: string
  url: string
  notes: string[]
}

const skills: SkillItem[] = [
  {
    icon: 'ph-brackets-curly',
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Golang', 'Java', 'Python', 'SQL'],
  },
  {
    icon: 'ph-package',
    title: 'Frameworks & Libraries',
    items: [
      'Vue',
      'Nuxt',
      'React',
      'Angular',
      'TailwindCSS',
      'PrimeVue',
      'SCSS',
    ],
  },
  {
    icon: 'ph-wrench',
    title: 'Tools & Platforms',
    items: [
      'Docker',
      'AWS',
      'Cloudflare',
      'GitHub Actions',
      'ArgoCD',
      'Datadog',
      'Jenkins',
    ],
  },
  {
    icon: 'ph-test-tube',
    title: 'Testing',
    items: ['Vitest', 'Jest', 'Mocha', 'Jasmine', 'Playwright', 'Cypress'],
  },
]

const items: ExperienceItem[] = [
  {
    companyName: 'Rialtic',
    position: 'Senior Software Engineer',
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
    position: 'Software Engineer III → Senior Software Engineer',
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
    position: 'Microsoft Collaboration Consultant',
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
    position: 'Software Engineer I → Software Engineer II',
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
    position: 'Associate Consultant → Consultant',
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
    position: 'Web Developer',
    dateStart: 'Nov 2016',
    dateEnd: 'Feb 2017',
    url: 'https://oslaagency.com/',
    notes: [
      'Maintained web presence for 30 local businesses',
      'Managed client engagement for new WordPress sites from design to development',
      'Developed custom WordPress themes to align with client branding',
    ],
  },
]
</script>

<template>
  <div class="flex flex-col gap-4 py-4">
    <section class="flex flex-col items-start">
      <SectionHeader as="h2" class="col-span-full" text="cv::HEADER" />
      <div
        class="flex w-full flex-col justify-between gap-2 pb-2 md:flex-row
          md:gap-4 md:pb-4"
      >
        <h3
          class="mb-2 flex flex-col items-center font-display
            text-primary-strong md:items-start"
        >
          <span class="text-[4rem]/15 lg:text-8xl">SEAN</span>
          <span class="text-[4rem]/15 lg:text-8xl">ALEX</span>
          <span class="text-[4rem]/15 lg:text-8xl">FREE</span>
          <span
            class="font-mono text-[1.25rem] tracking-wider whitespace-nowrap
              text-contrast lg:text-3xl"
          >
            [SENIOR SOFTWARE ENGINEER]
          </span>
        </h3>

        <CvCard class="w-full md:max-w-md md:self-end" />
      </div>
      <div
        class="h-2 w-full hazard-tape-secondary-strong md:h-4"
        aria-hidden="true"
      />
    </section>
    <section>
      <h3 class="sr-only">RESUME/CV</h3>
      <div class="flex flex-col gap-2 md:flex-row md:gap-4">
        <ContactCard class="grow basis-1/3" />
        <SkillsCard class="grow basis-1/2" />
      </div>
    </section>
  </div>
</template>
