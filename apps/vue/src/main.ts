// Shared styles and the showcase page definitions load first, as in the plain showcase.
import '../../../packages/css/dist/styles.css';
import '../../../showcase/core/showcase.css';
import '../../../packages/icons/dist/icons.js';
import '../../../showcase/core/registry.js';
import '../../../showcase/core/pages/tokens.js';
import '../../../showcase/core/pages/components.js';
import '../../../showcase/core/pages/components-2.js';
import '../../../showcase/core/pages/components-3.js';
import '../../../showcase/core/pages/layouts.js';
import '../../../showcase/vue/snippets.js';
import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import App from './App.vue';
import Home from './Home.vue';
import PageHost from './PageHost.vue';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/:page', component: PageHost },
  ],
});

createApp(App).use(router).mount('#app');
