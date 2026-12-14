import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/pages/index/IndexPage.vue'),
      meta: {
        title: 'INDEX',
      },
    },
    {
      path: '/resume',
      component: () => import('@/pages/resume/ResumePage.vue'),
      meta: {
        title: 'RESUME',
      },
    },
    {
      path: '/projects',
      component: () => import('@/pages/projects/ProjectsPage.vue'),
      meta: {
        title: 'PROJECTS',
      },
    },
    {
      path: '/design',
      component: () => import('@/pages/design/DesignPage.vue'),
      meta: {
        title: 'DESIGN',
      },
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
