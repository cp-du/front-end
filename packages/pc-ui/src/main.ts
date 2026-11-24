import { createApp } from 'vue';
import App from './App.vue';
import { i18n } from './locale';
import { router } from './router';
import { install } from './index';
import { setupStore } from './stores/index.js';

import '@/assets/styles/index.scss'
const app = createApp(App);
app.use(router);
setupStore(app);
install(app);
 app.use(i18n);
app.mount("#app");