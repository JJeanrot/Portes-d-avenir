import { createRouter, createWebHistory } from 'vue-router'
import { useSettingsStore } from '@/stores/settings.js'

const routes = [
    {
        path: '/',
        name: 'event',
        redirect: '/event'
    },
    {
        path: '/event/create',
        name: 'eventcreate',
        component: () => import('@/views/eventCreateView.vue'),
        meta: { organisateurRequis: true }
    },
    {
        path: '/event',
        name: 'getevent',
        component: () => import('@/views/eventPage.vue')
    },
    {
        path: '/materiel',
        name: 'materiel',
        component: () => import('@/views/materielPage.vue')
    },
    {
        path: '/faq',
        name: 'faq',
        component: () => import('@/views/faqPage.vue')
    },
    {
        path: '/event/validation',
        name: 'eventValidation',
        component: () => import('@/views/eventValidationView.vue')
    },
    {
        path: '/event/valider/:id',
        name: 'validerEvenement',
        component: () => import('@/views/eventValidatePage.vue'),
        props: true
    },
    {
        path: '/event/edit/:id',
        name: 'editEvenement',
        component: () => import('@/views/eventEditView.vue'),
        props: true
    },
    {
        path: '/event/delete/:id',
        name: 'deleteEvenement',
        component: () => import('@/views/eventDeletePage.vue'),
        props: true
    },
    {
        path: '/event/:id',
        name: 'eventDetail',
        component: () => import('@/views/eventDetailView.vue'),
        props: true
    }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

router.beforeEach((to) => {
  if (to.meta.organisateurRequis && !useSettingsStore().peutCreerEvenement) {
    return { name: 'getevent' }
  }
})

export default router
