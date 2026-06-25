import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import vuetify from './plugins/vuetify';

const app = createApp(App);
app.use(createPinia());
app.use(vuetify);

if (import.meta.env.DEV) {
	const { worker } = await import('./mocks/browser.js');
	await worker.start({ onUnhandledRequest: 'bypass' });
}

app.mount('#app');
