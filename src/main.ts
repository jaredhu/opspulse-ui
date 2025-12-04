import { createApp } from 'vue';
import './plugins/assets';
import { setupLoading, setupDayjs, setupAppVersionNotification } from './plugins/index';
import { setupStore } from './stores/index';
import { setupRouter } from './router/index';
import { setupI18n } from './i18n/index';
import App from './App.vue';

async function setupApp() {
  setupLoading();

  // setupIconifyOffline();

  setupDayjs();

  const app = createApp(App);

  setupStore(app);

  await setupRouter(app);

  setupI18n(app);

  setupAppVersionNotification();

  app.mount('#app');
}

setupApp();