import type { IconName } from '@/components/ui/Icon/icons'

import fractoidPreviewControls from '/fractoid/fractoid-controls.webp?url'
import fractoidPreviewEq from '/fractoid/fractoid-eq.webp?url'
import fractoidPreviewPlaylist from '/fractoid/fractoid-playlist.webp?url'

export interface GalleryImage {
  altText: string
  url: string
}

export interface ProjectItem {
  description: string
  logo?: IconName
  previewImages?: GalleryImage[]
  sourceUrl?: string
  startYear: number
  status: 'LIVE' | 'PLANNING' | 'DESIGN'
  tags: string[]
  title: string
  url?: string
}

export const featuredProject: ProjectItem = {
  description:
    'An audio-reactive fractal visualizer with customizable visuals and a 12-band graphic equalizer. Built with Vue, Reka UI, WebAudio API and WebGL/GLSL.',
  logo: 'fractoid',
  previewImages: [
    {
      altText: 'Playlist controls in the fractoid app',
      url: fractoidPreviewPlaylist,
    },
    {
      altText: 'Shader controls in the fractoid app',
      url: fractoidPreviewControls,
    },
    {
      altText: '12-band equalizer in the fractoid app',
      url: fractoidPreviewEq,
    },
  ],
  sourceUrl: 'https://github.com/seanfree/fractoid',
  startYear: 2023,
  status: 'LIVE',
  tags: ['Vue', 'TypeScript', 'WebGL', 'GLSL', 'R2'],
  title: 'Fractoid',
  url: 'https://fractoid.dev',
}

export const projects: ProjectItem[] = [
  {
    description: `An online editor for guitar tablature and standard notation, with high-quality playback in the browser. It's designed with classical guitar in mind, showing notation and tab together. Scores save as .tabber (JSON) and export to ASCII tab, PDF, GPX and MusicXML.`,
    logo: 'tabber',
    startYear: 2026,
    status: 'DESIGN',
    tags: ['Nuxt', 'Vue', 'TypeScript', 'WebAudio API', 'R2', 'D1'],
    title: 'Tabber.io',
  },
  {
    description:
      'A wearable waypoint finder on a Waveshare ESP32-S3 touch watch, with a compass and GPS that point an on-screen arrow at a saved target. Set waypoints by double-tap or over Bluetooth from a phone',
    logo: 'waypoint',
    startYear: 2026,
    status: 'PLANNING',
    tags: ['C++', 'ESP32', 'Embedded', 'Bluetooth'],
    title: 'Waypoint',
  },
  {
    description:
      "An audio-reactive particle visualization built with Three.js and React. Originally built on codepen, I'm currently redesigning the app from the ground up and it will be deployed as a Cloudflare Worker.",
    sourceUrl: 'https://github.com/SeanFree/musical-particles-v4',
    startYear: 2021,
    status: 'DESIGN',
    tags: ['React', 'TypeScript', 'Three.js', 'GLSL', 'WebAudio API'],
    title: 'Spheroid',
    url: 'https://codepen.io/seanfree/pen/BapdxVE',
  },
  {
    description:
      "A chrome extension that adds 4 dark mode themes to classtab.org. As a self-taught classical guitarist, I'm a long time user of classtab.org (around 24 years). Some facebook community members were requesting a dark mode for the site and I offered to develop a chrome extension.",
    logo: 'classtab',
    sourceUrl: 'https://github.com/seanfree/chrome-classtab-dark-mode',
    startYear: 2019,
    status: 'LIVE',
    tags: ['JavaScript', 'Chrome API'],
    title: 'Classtab Dark Mode',
    url: 'https://chromewebstore.google.com/detail/classtaborg-dark-mode/ekbhhepfdbfghbgpcfokaggmokndljoa',
  },
  {
    description:
      'My website highlighting professional experience and personal projects.',
    logo: 'seanfree',
    sourceUrl: 'https://github.com/seanfree/seanfree.dev',
    startYear: 2019,
    status: 'LIVE',
    tags: ['Vue', 'TypeScript', 'WebGL', 'GLSL'],
    title: 'SeanFree.dev',
  },
]
