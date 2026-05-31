import { createRouter, createWebHashHistory } from 'vue-router';
import routes from './routes';

const router = createRouter({
  history: createWebHashHistory(),
  linkExactActiveClass: 'active',
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash };
    }
    return { left: 0, top: 0 };
  }
});

export default router;
