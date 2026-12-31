import Home from './views/Home.vue'
export default [
  { path: '/', component: Home },
  { path: '/about', component: () => import('./views/About.vue') },
  { path: '/programmes', component: () => import('./views/Programmes.vue') },
  { path: '/programmes/:slug', component: () => import('./views/Programme.vue') },
  { path: '/projects', component: () => import('./views/Projects.vue') },
  { path: '/projects/:slug', component: () => import('./views/Project.vue') },
  { path: '/news', component: () => import('./views/News.vue') },
  { path: '/news/:slug', component: () => import('./views/Article.vue') },
  { path: '/get-involved', component: () => import('./views/GetInvolved.vue') },
  { path: '/resources', component: () => import('./views/Resources.vue') },
  { path: '/contact', component: () => import('./views/Contact.vue') },
  { path: '/404', component: () => import('./views/NotFound.vue') },
  { path: '/:all(.*)*', component: () => import('./views/NotFound.vue') },
]
