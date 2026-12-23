<script setup lang="ts">
import ConsoleLabel from '@/components/app/ConsoleLabel.vue'
import Card from '@/components/ui/Card/Card.vue'
import Link from '@/components/ui/Link/Link.vue'

const resumeFilePath = '/documents/Sean-Free-Resume-2026'

const idItems = [
  {
    label: 'ROLE',
    text: 'Senior SWE',
  },
  {
    label: 'STACK',
    text: 'Vue / TS',
  },
  {
    label: 'EXP',
    text: '10 years',
  },
]
</script>

<template>
  <Card as="section" color="secondary" variant="outline">
    <template #header>
      <ConsoleLabel as="h4" variant="comment">cv::SEAN_FREE</ConsoleLabel>
    </template>

    <div class="col-span-6 flex items-start gap-2 md:gap-4">
      <img
        alt="Portrait of Sean Free"
        class="size-38 grayscale-100 md:size-38"
        src="/sean-free-photo.png"
      />
      <div class="flex flex-col gap-2">
        <ul
          class="mb-2 flex flex-col gap-2 font-mono text-sm text-contrast
            md:gap-3 md:text-base"
        >
          <li
            v-for="{ label, text } in idItems"
            :key="label"
            class="flex items-center"
          >
            <span class="text-neutral-strong">{{ label }}</span>
            <ConsoleLabel>{{ text }}</ConsoleLabel>
          </li>
        </ul>
        <p class="mb-0 w-full font-wildcard text-4xl text-contrast">
          SEAN ALEXANDER FREE
        </p>
      </div>
    </div>
    <template #footer>
      <div class="flex flex-wrap items-center gap-2 md:gap-4">
        <p class="mb-0 basis-full font-mono">RESUME</p>
        <Link
          class="flex-1"
          color="secondary"
          download
          :href="`${resumeFilePath}.pdf`"
          start-icon="filePdf"
          variant="solid"
        >
          DOWNLOAD PDF
        </Link>

        <Link
          class="flex-1"
          color="secondary"
          download
          :href="`${resumeFilePath}.docx`"
          start-icon="file"
          variant="outline"
        >
          DOWNLOAD DOCX
        </Link>
      </div>
    </template>
  </Card>
</template>
