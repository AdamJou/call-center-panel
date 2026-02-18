import { createRouter, createWebHistory } from 'vue-router'

const APP_TITLE = 'Call Center – Panel Operatora'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'tickets-list',
      component: () => import('@/views/TicketsListView.vue'),
    },
    {
      path: '/ticket/:id',
      name: 'ticket-details',
      component: () => import('@/views/TicketDetailsView.vue'),
      props: (route) => ({ id: Number(route.params.id) }),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

router.afterEach((to) => {
  if (to.name === 'ticket-details') {
    const ticketId = Number(to.params.id)

    document.title = Number.isFinite(ticketId)
      ? `Zgłoszenie #${ticketId} – ${APP_TITLE}`
      : `Zgłoszenie – ${APP_TITLE}`
    return
  }

  document.title = APP_TITLE
})

export default router
