import { createApp } from 'vue';
import App from './App.vue';
import router from './router/index';
import i18n from './i18n';
import BlackDashboard from './plugins/blackDashboard';

const app = createApp(App);

app.use(router);
app.use(i18n);
app.use(BlackDashboard);

app.mount('#app');
