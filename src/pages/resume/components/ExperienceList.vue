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
  },
  {
    companyName: 'JumpCloud',
    position: 'SWE III → Senior SWE',
    dateStart: 'Sep 2021',
    dateEnd: 'May 2025',
    url: 'https://jumpcloud.com/',
    notes: [
      'Lead engineer on a rebuild of the internal design system, partnering with the VP of UX and a staff product',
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
      'Developed an OKR management app for Microsoft Teams, with real-time streaming updates using WebSockets',
    ],
  },
  {
    companyName: 'Unum',
    position: 'SWE I → SWE II',
    dateStart: 'Apr 2019',
    dateEnd: 'Jun 2021',
    url: 'https://unum.com/',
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
  },
  {
    companyName: 'Sparq (formerly RSI)',
    position: 'Assoc. Consultant → Consultant',
    dateStart: 'Feb 2017',
    dateEnd: 'Apr 2019',
    url: 'https://teamsparq.com/',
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
  },
  {
    companyName: 'OSLA (formerly Alison South Marketing)',
    position: 'Web Dev',
    dateStart: 'Nov 2016',
    dateEnd: 'Feb 2017',
    url: 'https://oslaagency.com/',
    notes: [
      'Maintained web presence for 30 small businesses on WordPress and static HTML, including titles, meta tags, web manifests, and HTTPS certificates',
      'Introduced Google Analytics to client sites and managed it, building on semantic, mobile-first HTML',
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
        ASSOCIATE OF APPLIED SCIENCE
      </p>
      <p>
        <span class="text-contrast">AIKEN TECHNICAL COLLEGE</span>
        // 2014 - 2016
      </p>
    </Card>
  </div>
</template>
