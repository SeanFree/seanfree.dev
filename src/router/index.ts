import { createRouter, createWebHistory } from 'vue-router'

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
                title: 'CATALYST DS // FOUNDATIONS',
              },
            },
          ],
        },
      ],
    },
  ],
})

router.beforeEach((to) => {
  document.title = `SEANFREE.DEV // ${to.meta.title}`
})

router.beforeEach((to, from) => {
  if (to.path !== from.path) {
    document.body.dispatchEvent(new Event('route-change'))
  }
})

export default router
