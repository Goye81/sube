// eslint-disable-next-line import/no-extraneous-dependencies
import { io } from 'socket.io-client';

class SocketioService {
  socket;

  count = 0;

  counter= 0;

  setupSocketConnection() {
    this.socket = io(process.env.VUE_APP_SOCKET_ENDPOINT);
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }

  login(username, color) {
    console.log('sss', username, color);
    this.socket.emit('login', username, color);
    // this.socket.on('user_name', (data) => {
    //   console.log('data', data);
    // });
  }

  createOther() {
    this.socket.on('user_name', (data, data2) => {
      console.log('data', data);
      console.log('data2', data2);
      return { data, data2 };
    });
  }

  increment() {
    this.socket.emit('suma', this.count += 1);
    this.socket.on('sumaDelServidor', (data) => {
      this.counter = data;
    });
  }

  socket() {
    return this.socket;
  }
}

export default new SocketioService();
