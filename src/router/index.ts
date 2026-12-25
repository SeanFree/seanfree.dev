import type { Component } from 'vue'

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import { useCaseFileAcknowledge } from '@/composables/useSessionAcknowledge'

const specimens = import.meta.glob<boolean, string, Component>(
  '@/components/ui/*/*.specimen.vue',
)

export const specimenRoutes: RouteRecordRaw[] = Object.entries(specimens).map(
  ([path, component]) => {
    const folder = path.split('/').at(-2)!
    const slug = folder.toLowerCase()
    const componentName = folder.toUpperCase()

    return {
      component,
      meta: {
        label: componentName,
        title: `DESIGN::${componentName}`,
      },
      name: `design-components-${slug}`,
      path: slug,
    }
  },
)

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      component: () => import('@/pages/NotFound.vue'),
      meta: {
        title: '404',
      },
      name: 'not-found',
      path: '/:pathMatch(.*)*',
    },
    {
      component: () => import('@/pages/index/IndexPage.vue'),
      meta: {
        title: 'INDEX',
      },
      name: 'index',
      path: '/',
    },
    {
      component: () => import('@/pages/resume/ResumePage.vue'),
      meta: {
        title: 'RESUME',
      },
      name: 'resume',
      path: '/resume',
    },
    {
      component: () => import('@/pages/projects/ProjectsPage.vue'),
      meta: {
        title: 'PROJECTS',
      },
      name: 'projects',
      path: '/projects',
    },
    {
      children: [
        {
          children: [
            {
              component: () => import('@/pages/design/foundations/Color.vue'),
              meta: {
                title: 'DESIGN::COLOR',
              },
              name: 'design-foundations-color',
              path: 'color',
            },
            {
              component: () =>
                import('@/pages/design/foundations/Typography.vue'),
              meta: {
                title: 'DESIGN::TYPOGRAPHY',
              },
              name: 'design-foundations-typography',
              path: 'typography',
            },
            {
              component: () =>
                import('@/pages/design/foundations/Patterns.vue'),
              meta: {
                title: 'DESIGN::PATTERNS',
              },
              name: 'design-foundations-patterns',
              path: 'patterns',
            },
            {
              component: () => import('@/pages/design/foundations/States.vue'),
              meta: {
                title: 'DESIGN::STATES',
              },
              name: 'design-foundations-states',
              path: 'states',
            },
            {
              component: () =>
                import('@/pages/design/foundations/MotionLayers.vue'),
              meta: {
                title: 'DESIGN::MOTION & LAYERS',
              },
              name: 'design-foundations-motion-layers',
              path: 'motion-layers',
            },
          ],
          path: 'foundations',
          redirect: { name: 'design-foundations-color' },
        },
        {
          children: specimenRoutes,
          path: 'components',
        },
      ],
      component: () => import('@/pages/design/DesignPage.vue'),
      meta: {
        title: 'DESIGN',
      },
      name: 'design',
      path: '/design',
      redirect: { name: 'design-foundations-color' },
    },
    {
      beforeEnter() {
        const { hasAcknowledged } = useCaseFileAcknowledge()

        if (!hasAcknowledged.value) return { name: 'projects' }
      },
      component: () => import('@/pages/case-file/CaseFilePage.vue'),
      meta: {
        title: 'VOID',
      },
      name: 'case-file',
      path: '/case-file',
    },
  ],
})

router.beforeEach((to) => {
  document.title = `SEAN FREE // ${to.meta.title}`
})

export default router
