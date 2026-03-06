// eslint-disable-next-line import/no-extraneous-dependencies
const app = require('express')();
const http = require('http').createServer(app);
// eslint-disable-next-line import/no-extraneous-dependencies
const io = require('socket.io')(http, {
  cors: {
    origins: ['http://localhost:8080'],
  },
});
const DataBase = require('@/services/database');

const db = new DataBase();

const users = {};
// let elementsArray = [];
// let ids = [];

app.get('/', (req, res) => {
  res.send('<h1>Hey Socket.io</h1>');
});

io.on('connect', (socket) => {
  console.log('a user connected');

  if (io.sockets.connected) socket.emit('connections', Object.keys(io.sockets.connected).length);

  else socket.emit('connections', 0);

  // socket.on('login', () => {

  // });
  socket.on('joined', async (name) => {
    let messageData = null;
    const data = {
      name,
      user_id: socket.id,
    };
    const user = await db.addUser(data);
    if (user) {
      messageData = await db.fetchUserMessages(data);
    }
    socket.broadcast.emit('joined', messageData);
  });

  socket.on('leave', (data) => {
    socket.broadcast.emit('leave', data);
  });
  // Manejar el evento para enviar la información de conexión a otros usuarios
  socket.on('login', (name, color, posicion) => {
    users[socket.id] = {
      id: socket.id,
      name,
      color,
      posicion, // Supongamos que la posición es un objeto con coordenadas x, y, z
    };
    // socket.emit('login_exitoso', users[socket.id]);
    io.emit('usuario_conectado', users[socket.id]);
    console.log('usssss', users[socket.id]);
    // Emitir el evento a todos los clientes conectados, excepto al cliente actual
    // socket.broadcast.emit('usuario_conectado', users[socket.id]);
  });
  socket.on('enviar_movimiento', (posicion) => {
    users[socket.id] = {
      id: socket.id,
      posicion,
    };
    console.log('users', users[socket.id]);
    console.log('users', posicion);
    socket.emit('usuario_movido', users[socket.id]);
  });

  socket.on('elements', (elements) => {
    // elementsArray = [...elementsArray, elements];
    // console.log('array', elements);
    socket.emit('elements', elements);
  });

  socket.on('elementoos', (element) => {
    // if (element !== users[socket.id].id)
    // ids = [...ids, element];
    socket.emit('elementoos', element);
    // console.log('ele', ids);
  });

  socket.on('action', (data) => {
    console.log('entra');
    io.emit('action', data);
  });

  socket.on('disconnect', () => {
    console.log('Usuario desconectado');
    delete users[socket.id];
    io.emit('usuario_desconectado', socket.id);
  });

  // socket.on('enviar_movimiento', (data) => {
  //   users[socket.id].posicion = data.posicion;

  //   // Emitir el evento a todos los clientes conectados, excepto al cliente actual
  //   socket.broadcast.emit('usuario_movido', users[socket.id]);
  // });

  // // Manejar la desconexión de un cliente
  // socket.on('disconnect', () => {
  //   console.log('Usuario desconectado');

  //   // Eliminar al usuario de la lista de usuarios conectados
  //   delete users[socket.id];

  //   // Emitir el evento a todos los clientes conectados
  //   io.emit('usuario_desconectado', socket.id);
  // });

  // socket.on('disconnect', () => {
  //   console.log('user disconnected');
  //   if (users.includes(socket.id)) {
  //     // delete users[socket.username];
  //     for (let i = 0; i < users.length; i += 1) {
  //       if (users[i] === socket.id) {
  //         users.splice(i, 1);
  //       }
  //     }
  //   }
  // });

  // socket.on('chatMessage', (msg) => {
  //   io.emit('chatMessage', msg);
  //   console.log('mama', msg);
  // });

  // socket.on('login', () => {
  //   // Emite a todos menos al usuario logueado
  //   users = [...users, socket.id];
  //   socket.emit('socket.id', socket.id);
  //   io.emit('afterLogin', users);
  //   console.log('users', users);
  //   console.log('usersss');
  // });

  // socket.on('move', (cameraPosition, socketId) => {
  //   // if (users.length === 1) {
  //   //   // socket.emit('moveIn', cameraPosition);
  //   //   socket.emit('sockeidMove', socketId, cameraPosition);
  //   //   console.log('iiii', socketId);
  //   // } else {
  //   // socket.broadcast.emit('moveIn', cameraPosition);
  //   io.emit('sockeidMove', socketId, cameraPosition);
  //   // io.emit('sockeidMove', socketId, cameraPosition);
  //   console.log('iiii2', socketId, cameraPosition);
  //   // }
  // });

  // todo - escuchar los cambios en el array de users y emitirlos a todos
});

http.listen(3000, () => {
  console.log('listeninghttp on *:3000');
});

module.exports = app;
