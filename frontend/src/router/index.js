import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/',         name: 'home',     component: () => import('@/views/HomeView.vue') },
  { path: '/cases',    name: 'cases',    component: () => import('@/views/CasesView.vue') },
  { path: '/capabilities', name: 'capabilities', component: () => import('@/views/CapabilitiesView.vue') },
  { path: '/about',    name: 'about',    component: () => import('@/views/AboutView.vue') },
  { path: '/contact',  name: 'contact',  component: () => import('@/views/ContactView.vue') },
  { path: '/agreement',name: 'agreement',component: () => import('@/views/AgreementView.vue') },
  { path: '/privacy',  name: 'privacy',  component: () => import('@/views/PrivacyView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
