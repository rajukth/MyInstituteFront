import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { title: 'Home' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { title: 'About Us' },
  },
  {
    path: '/courses',
    name: 'courses',
    component: () => import('../views/CoursesView.vue'),
    meta: { title: 'Courses' },
  },
  {
    path: '/courses/:slug',
    name: 'course-details',
    component: () => import('../views/CourseDetailsView.vue'),
    meta: { title: 'Course Details' },
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../views/BlogView.vue'),
    meta: { title: 'Blog' },
  },
  {
    path: '/blog/:slug',
    name: 'blog-details',
    component: () => import('../views/SingleBlogView.vue'),
    meta: { title: 'Blog Single' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue'),
    meta: { title: 'Contact us' },
  },
  {
    path: '/elements',
    name: 'elements',
    component: () => import('../views/ElementsView.vue'),
    meta: { title: 'Elements' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: 'Page Not Found' },
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const baseTitle = 'Etrain'
  document.title = to.meta?.title ? `${to.meta.title} | ${baseTitle}` : baseTitle
})

export default router
