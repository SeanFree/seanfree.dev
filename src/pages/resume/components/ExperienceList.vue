<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'

import ExperienceCard, { type ExperienceItem } from './ExperienceCard.vue'

const items: ExperienceItem[] = [
  {
    companyName: 'Rialtic',
    dateEnd: 'Present',
    dateStart: 'June 2025',
    notes: [
      'Maintained pnpm monorepo of Nuxt, Vue, and TypeScript apps and Rialtic’s internal design system',
      'Rebuilt design system tooling with Nuxt UI and TailwindCSS, documented with Nuxt Content, and a custom MCP server',
      'Built an MCP server for Rialtic’s design system, integrated with Claude and ChatGPT, deployed to Cloudflare',
      'Built customer-facing product features from Figma designs in collaboration with the UX team',
      'Wrote an agent skill to audit components for semantic HTML, such as tabular data rendered as a list instead of a table',
      'Built an extensible Nuxt module integrating groundcover RUM across multiple UI apps, with builtin PHI and PII redaction',
      'Optimized REST API policy services, reducing load times by 60%',
      'Contributed to the core policy management API built with Node, generated API types for UI apps with OpenAPI codegen',
      'Shipped weekly behind Unleash and GitLab feature flags using GitLab CI and Cloudflare',
      'Architected an interactive policy engine visualization with VueFlow, collaborating with the engines team',
    ],
    position: 'Senior SWE',
    url: 'https://rialtic.io',
  },
  {
    companyName: 'JumpCloud',
    dateEnd: 'May 2025',
    dateStart: 'Sep 2021',
    notes: [
      'Lead engineer on a rebuild of the internal design system, partnering with the VP of UX and a staff designer',
      'Built a design token library with TailwindCSS and TypeScript, documented with Storybook',
      'Contributed to Figma design token library and UI kit in partnership with UX',
      'Cut UI package CSS bundle size by 30% with PurgeCSS, then further by migrating to TailwindCSS',
      'Built the UI for the console’s LLM-powered search, leveraging self-hosted models',
      'Contributed to pnpm/nx micro-frontend architecture planning and development',
      'Introduced Vue lazy loading and made rendering improvements with ResizeObserver and MutationObserver',
      'Shipped weekly behind LaunchDarkly flags with ArgoCD canary deployments, monitored in Datadog',
      'Integrated FullStory into UI apps and configured tracking for my team’s pages',
      'Mentored junior and mid-level engineers, helped with growth plans and objectives, interviewed full-stack candidates',
    ],
    position: 'SWE III → Senior SWE',
    url: 'https://jumpcloud.com/',
  },
  {
    companyName: 'Thrive',
    dateEnd: 'Sep 2021',
    dateStart: 'Jun 2021',
    notes: [
      'Built and maintained SharePoint tenants for clients',
      'Delivered custom UI solutions using SharePoint Framework, React, and TypeScript',
      'Managed service tickets in ServiceNow, meeting client needs in a fast-paced environment',
      'Actively gathered client feedback and delivered iterative feature updates',
      'Developed an OKR management app for Microsoft Teams, with real-time streaming updates using WebSockets',
    ],
    position: 'Fullstack SWE',
    url: 'https://thrivenextgen.com/',
  },
  {
    companyName: 'Unum',
    dateEnd: 'Jun 2021',
    dateStart: 'Apr 2019',
    notes: [
      'Architected a design token library for design system compliance in React and Vue apps',
      'Targeted WCAG AA, fixing audit-team findings and automating basic checks with Pa11y',
      'Led a new React portal application, planning deliverables to meet deadlines',
      'Tested the portal with React Testing Library, and introduced Mocha, Sinon, Chai, ESLint, and Prettier',
      'Added snapshot testing to catch unintended UI changes and regressions',
      'Contributed bug fixes and features to the policy REST API in C#/.NET',
      'Ran A/B tests with Optimizely on consumer-facing apps',
      'Built a Vue employer portal for managing insurance policies, working within HIPAA requirements',
    ],
    position: 'SWE I → SWE II',
    url: 'https://unum.com/',
  },
  {
    companyName: 'Sparq (formerly RSI)',
    dateEnd: 'Apr 2019',
    dateStart: 'Feb 2017',
    notes: [
      'Built and maintained design system component libraries',
      'Built research and listings UI apps (AngularJS, React) for Cars.com and ran Optimizely A/B tests',
      'Built server-rendered pages with hapi and Handlebars for Cars.com marketplace pages',
      'Managed Google Analytics and worked with product to measure conversions and identify requirements for SEO updates',
      'Maintained page titles, meta tags, and web manifests, and contributed to the sitemap',
      'Built a Node.js ETL pipeline from S3 through Lambda into PostgreSQL',
      'Contributed to Java microservices and a Node.js API gateway',
      'Built UI for Enterprise Holdings (AngularJS, Google Maps API), led daily production deployments with Jenkins',
    ],
    position: 'Assoc. Consultant → Consultant',
    url: 'https://teamsparq.com/',
  },
  {
    companyName: 'OSLA (formerly Alison South Marketing)',
    dateEnd: 'Feb 2017',
    dateStart: 'Nov 2016',
    notes: [
      'Maintained web presence for 30 small businesses on WordPress and static HTML, including titles, meta tags, web manifests, and HTTPS certificates',
      'Introduced Google Analytics to client sites and managed it, building on semantic, mobile-first HTML',
      'Developed custom WordPress themes to align with client branding',
      'Designed sites and logos for new clients in Adobe Illustrator and InVision',
    ],
    position: 'Web Dev',
    url: 'https://oslaagency.com/',
  },
]
</script>

<template>
  <div class="flex flex-col gap-2 md:gap-4">
    <ExperienceCard
      v-for="(item, i) in items"
      :key="item.companyName"
      :index="items.length - i"
      :item
    />
    <Card color="primary" variant="marker">
      <template #header>
        <ConsoleLabel variant="comment">cv::EDUCATION</ConsoleLabel>
      </template>
      <p class="heading-sm text-2xl text-contrast">
        ASSOCIATE OF APPLIED SCIENCE
      </p>
      <p>
        <span class="text-contrast">AIKEN TECHNICAL COLLEGE</span>
        // 2014 - 2016
      </p>
    </Card>
  </div>
</template>
