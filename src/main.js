import { createApp } from 'vue';
// eslint-disable-next-line import/no-extraneous-dependencies
// import VueSocketIO from 'vue-3-socket.io';
// import SocketIO from 'socket.io-client';
import App from './App.vue';
import router from './router';
import store from './store';

const app = createApp(App);

// const options = { path: 'http://localhost:8080/sube/' };

// app.use(new VueSocketIO({
//   debug: true,
//   connection: SocketIO('http://localhost:3000/'),
//   vuex: {
//     store,
//     actionPrefix: 'SOCKET_',
//     mutationPrefix: 'SOCKET_',
//   },
// }));

app.use(store).use(router).mount('#app');
