import type { Component } from 'vue'

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const specimens = import.meta.glob<boolean, string, Component>(
  '@/components/ui/*/*.specimen.vue',
)

export const specimenRoutes: RouteRecordRaw[] = Object.entries(specimens).map(
  ([path, component]) => {
    const folder = path.split('/').at(-2)!
    const slug = folder.toLowerCase()
    const componentName = folder.toUpperCase()

    return {
      path: slug,
      name: `design-components-${slug}`,
      component,
      meta: {
        title: `DESIGN::${componentName}`,
        label: componentName,
      },
    }
  },
)

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => import('@/pages/index/IndexPage.vue'),
      meta: {
        title: 'INDEX',
      },
    },
    {
      path: '/resume',
      name: 'resume',
      component: () => import('@/pages/resume/ResumePage.vue'),
      meta: {
        title: 'RESUME',
      },
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/pages/projects/ProjectsPage.vue'),
      meta: {
        title: 'PROJECTS',
      },
    },
    {
      path: '/design',
      name: 'design',
      redirect: { name: 'design-foundations-color' },
      component: () => import('@/pages/design/DesignPage.vue'),
      meta: {
        title: 'DESIGN',
      },
      children: [
        {
          path: 'foundations',
          redirect: { name: 'design-foundations-color' },
          children: [
            {
              path: 'color',
              name: 'design-foundations-color',
              component: () => import('@/pages/design/foundations/Color.vue'),
              meta: {
                title: 'DESIGN::COLOR',
              },
            },
            {
              path: 'typography',
              name: 'design-foundations-typography',
              component: () =>
                import('@/pages/design/foundations/Typography.vue'),
              meta: {
                title: 'DESIGN::TYPOGRAPHY',
              },
            },
          ],
        },
        {
          path: 'components',
          children: specimenRoutes,
        },
      ],
    },
  ],
})

router.beforeEach((to) => {
  document.title = `// ${to.meta.title}`
})

router.beforeEach((to, from) => {
  if (to.path !== from.path) {
    document.body.dispatchEvent(new Event('route-change'))
  }
})

export default router
