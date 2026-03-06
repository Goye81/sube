<template>
  <div class="Sube">
    <iframe
      id="showcase"
      title="Sube"
      frameborder="0"
      allowfullscreen
      allow="xr-spatial-tracking"
    ></iframe>
    <pre id="pointer_position_text" />
      <LoginPanel
      v-if="login"
      @login="getUserName"
      />
  </div>
</template>

<script>
import Text from '@/components/js/3DText';
import LoginPanel from '@/components/common/LoginPanel.vue';
// eslint-disable-next-line import/no-extraneous-dependencies
import { io } from 'socket.io-client';
// import SocketioService from '@/services/socketio.service';

const URL = '/sube/bundle/showcase.html?m=V68DiharDYH&applicationKey=r953x6k93u887efx5c1ddxa4a&play=1&qs=1';

export default {

  components: {
    LoginPanel,
  },

  computed: {
    showcaseSrc() {
      return URL;
    },
  },

  data() {
    return {
      showcase: undefined,
      key: 'r953x6k93u887efx5c1ddxa4a',
      sdk: undefined,
      started: 0,
      login: false,
      socket: undefined,
      element: undefined,
      socketId: undefined,
      elements: [],
      msg: '',
      user: undefined,
      position: undefined,
      usuariosConectados: {},
      modelnode: undefined,
      deserializedSceneObject: undefined,
      elementsId: [],
      connections: 0,
      ready: false,
      info: [],
    };
  },

  created() {
    this.socket = io(process.env.VUE_APP_SOCKET_ENDPOINT);
    this.socket.on('connect', () => {
      console.log('connected');
    });
    this.onSocket();
    this.createOther();
    this.movve();
    this.socket.on('joined', (data) => {
      this.info.push({
        username: data.name,
        type: 'joined',
      });
      setTimeout(() => {
        this.info.length = 0;
      }, 5000);
    });
  },

  // sockets: {
  //   connect() {
  //     console.log('socket connected');
  //   },

  //   chatMessage(msg) {
  //     console.log('chatMessage', msg);
  //   },
  // },

  mounted() {
    this.showcase = document.getElementById('showcase');
    this.showcase.src = this.showcaseSrc;
    this.showcase.addEventListener('load', () => this.connectShowcase());
  },

  methods: {
    async connectShowcase() {
      try {
        this.sdk = await this.showcase.contentWindow.MP_SDK.connect(
          this.showcase,
          this.key,
          '3.6',
        );
        this.startingApp();
      } catch (e) {
        console.log('sdk', e);
      }
    },

    async startingApp() {
      await this.sdk.App.state.subscribe((appState) => {
        if (appState.phase === 'appphase.playing') {
          // this.addText(this.sdk, this.username, this.color);
          this.sdk.Sweep.current.subscribe((currentSweep) => {
            // console.log('sweep', currentSweep);
            this.sweepPosition = currentSweep.position;
            if (this.login === false) {
              this.movement();
            }
          });
          // setTimeout(async () => {
          //   this.cameraPosition();
          // }, 2000);
          // this.cameraPosition();
          this.login = true;
        }
      });
    },

    makeText() {
      return new Text();
    },

    async addText(sdk, username, color) {
      sdk.Scene.register('text', this.makeText);
      const [sceneObject] = await sdk.Scene.createObjects(1);
      const element = sceneObject.addNode();
      element.addComponent('mp.lights', {
        enable: true,
        color: { r: 1, g: 1, b: 1 },
        intesity: 1,
      });
      element.name = this.socket.id;
      const modelnode = element.addComponent('text');
      console.log('node', modelnode);
      modelnode.inputs.text = username;
      modelnode.inputs.color = color;
      modelnode.inputs.id = this.socket.id;
      modelnode.socket = this.socket;
      console.log('objectnode', element);
      // this.elements.push(element.id);
      // this.elements = [...this.elements, modelnode];
      this.socket.emit('elementoos', element.name);
      // console.log('elements', this.elements);
      // nameModel.inputs.name = id;
      // console.log('element.id', nameModel);
      element.obj3D.scale.set(0.05, 0.05, 0.05);
      element.obj3D.position.set(1.95, 1.45, 1.38);
      // console.log('elementto', this.element);
      // this.socket.emit('elements', this.element);
      // element.start();
      // this.elements.push(element);
      // console.log('object', element.obj3D);
      const serializedString = await sdk.Scene.serialize(sceneObject);
      console.log('serializedString', serializedString);
      this.socket.emit('elements', serializedString);
    },

    onSocket() {
      // let hex;
      this.socket.on('elements', (elements) => {
        this.elements = [...this.elements, elements];
        console.log('jsjsjs', this.elements);
        this.elements.forEach(async (element) => {
          // console.log('element', element.payload.objects[0].name);
          // if (element.includes(this.socket.id.toString())) {
          //   const id = /id":"(.*?)"/.exec(element)[1];
          //   const he = new RegExp(id, 'g');
          //   hex = element.match(he);
          //   console.log('hex', hex);
          // }
          this.deserializedSceneObject = await this.sdk.Scene.deserialize(element);
          // console.log('deserializedSceneObject', deserializedSceneObject);
          this.deserializedSceneObject.start();
          // this.element = this.deserializedSceneObject.findNodeById(hex[0]);
          // console.log('objectssssss', this.element);
        });
      });
      this.socket.on('elementoos', (element) => {
        console.log('elementoos', element);
      });
    },

    async getUserName(name, color) {
      this.logIn(name, color);
      // this.createOther();
      // let deserializedSceneObject;
      // this.socket.on('elements', (elements) => {
      //   this.elements = [...this.elements, elements];
      //   console.log('jsjsjs', this.elements);
      //   this.elements.forEach(async (element) => {
      //     // console.log('element', element.payload.objects[0].name);
      //     this.deserializedSceneObject = await this.sdk.Scene.deserialize(element);
      //     // console.log('deserializedSceneObject', deserializedSceneObject);
      //     this.deserializedSceneObject.start();
      //     // this.element = deserializedSceneObject.findNodeById(this.elements[0]);
      //     // console.log('objectssssss', this.element);
      //   });
      // });
      // this.socket.on('elementoos', (element) => {
      //   console.log('elementoos', element);
      // });
      // this.socket.on('elementoos', (element) => {
      //   console.log('elementoos', element.toString());
      //   this.element = element;
      // });
      // console.log('element', elements);
      // deserializedSceneObject = await this.sdk.Scene.deserialize(elements);
      // deserializedSceneObject.start();
      // });
      // console.log('name', name, color);
      // this.socket.emit('login', this.sweepPosition);
      // await this.addText(this.sdk, name, color);
      // this.socket.emit('login', this.sweepPosition);
      // this.socket.on('login_exitoso', (usuario) => {
      //   console.log('login_exitoso', usuario);
      //   // this.usuariosConectados[this.socket.id] = usuario;
      // });
      // setTimeout(async () => {
      //   await this.addText(this.sdk, name, color);
      //   this.socket.on('usuario_conectado', (usuario) => {
      //     console.log('usuario_conectado', usuario);
      //     this.usuariosConectados[usuario.id] = usuario;
      //   });
      //   this.deleteUser();
      //   this.socket.on('elements', async (elements) => {
      //     elements.forEach((element) => {
      //       console.log('element', element);
      //       deserializedSceneObject = this.sdk.Scene.deserialize(element);
      //       this.elements = [...this.elements, deserializedSceneObject];
      //       console.log('elements', this.elements);
      //     });
      //     // deserializedSceneObject = await this.sdk.Scene.deserialize(elements);
      //     // console.log('elementss', deserializedSceneObject);
      //     // deserializedSceneObject.start();
      //   });
      // }, 2000);
      this.login = false;
    },

    move(cameraPosition) {
      this.$socket.emit('move', cameraPosition);
    },

    getIdMove() {
      this.socket.on('sockeidMove', (id, position) => {
        console.log('idMove', id, position);
        console.log('elements', this.elements);
        this.elements.forEach((element) => {
          console.log('eeeeeeee', element);
          if (element.id === id) {
            element.obj3D.position.set(position.x, 1.45, position.z);
          }
        });
      });
    },

    moveIn() {
      this.$socket.on('moveIn', (sweepPosition) => {
        // console.log('position', sweepPosition);
        this.element.obj3D.position.set(sweepPosition.x, 1.45, sweepPosition.z);
      });
    },

    movve() {
      let hex;
      this.socket.on('usuario_movido', (data) => {
        this.elements.forEach(async (element) => {
          // console.log('element', element.payload.objects[0].name);
          if (element.includes(this.socket.id.toString())) {
            const id = /id":"(.*?)"/.exec(element)[1];
            const he = new RegExp(id, 'g');
            hex = element.match(he);
            console.log('hex', hex);
          }

          this.element = this.deserializedSceneObject.findNodeById(hex[0]);
          this.element.position.set(data.posicion.x, 1.45, data.posicion.z);
          console.log('objectssssss', this.element);
        });
        // console.log('usuario_movido', data.id);
        // console.log('id', this.socket.id);
        // if (data.id !== this.socket.id) {
        //   this.element.position.set(data.posicion.x, 1.45, data.posicion.z);
        // }

        // this.element.obj3D.scale.set(usuario.posicion.x, 0.1, usuario.posicion.z);
        // this.usuariosConectados[usuario.id].posicion = usuario.posicion;
      });
    },

    movement() {
      // this.socket.on('movement', (position) => {
      //   console.log('position', position);
      //   this.element.obj3D.position.set(position.x, 1.45, position.z);
      // });
      // console.log('gggg', this.position);
      this.socket.emit('enviar_movimiento', this.sweepPosition);
      // this.socket.on('usuario_movido', (data) => {
      //   console.log('usuario_movido', data.id);
      //   console.log('id', this.socket.id);
      // if (data.id !== this.socket.id) {
      //   this.element.position.set(data.posicion.x, 1.45, data.posicion.z);
      // }

      // this.element.obj3D.scale.set(usuario.posicion.x, 0.1, usuario.posicion.z);
      // this.usuariosConectados[usuario.id].posicion = usuario.posicion;
      // });
    },

    deleteUser() {
      this.socket.on('usuario_desconectado', (usuarioId) => {
        delete this.usuariosConectados[usuarioId];
      });
    },

    afterLogin() {
      this.socket.on('afterLogin', (usersArray) => {
        console.log('afterLogin', usersArray);
      });
    },

    getSocketId() {
      this.socket.on('socket.id', (id) => {
        console.log('socketId', id);
        this.socketId = id;
      });
    },

    cameraPosition() {
      this.sdk.Camera.pose.subscribe((pose) => {
        console.log('position', pose.position);
        this.position = pose.position;
        if (this.login === false) {
          this.movement(pose);
        }
        // this.move(pose.position);
        // this.getIdMove();
      });
    },

    // moveIn() {
    //   this.socket.on('moveIn', (x, y, z) => {
    //     this.element.obj3D.position.set(x, y, z);
    //   });
    // }

    logIn(username, color) {
      console.log('sss', username, color);
      // this.socket.emit('login', username, color, this.sweepPosition);
      this.socket.emit('joined', username, color, this.sweepPosition);
      // this.createOther();
      // this.addText(this.sdk, username, color);
    },

    createOther() {
      this.socket.on('usuario_conectado', (user) => {
        console.log('userrrr', user);
        this.addText(this.sdk, user.name, user.color);
        console.log('uuu2222', user);
        this.username = user.name;
        this.color = user.color;
        console.log('uuu', this.username, this.color);
      });
    },

    initSweep(sdk) {
      sdk.on(sdk.Sweep.Event.ENTER, (last, current) => {
        if (current === 'af567d972ffc4ab19a04bc120ec1a7b7') {
          this.socket.emit('move', 1.95, 1.5, 1.38);
        }
        if (current === '6f154b20fef14dfc8dde6217b596bbe8') {
          this.socket.emit('move', 1.85, 1.5, -0.16);
        }
        if (current === '030cd05bb580488abdaa074bdcf75cb1') {
          this.socket.emit('move', 0.03, 1.5, -0.06);
        }
        if (current === 'f3afe01129fa4310a966883e5d62727a') {
          this.socket.emit('move', 3.96, 1.5, -0.99);
        }
      });
    },

    clone() {
      this.socket.on('action', (data) => {
        console.log('entrar2');
        // Actualizar la posición del cubo según la acción recibida
        this.element.obj3D.position.set(data.position);
        // this.element.obj3D.rotation.copy(data.rotation);
      // Otros datos que desees sincronizar (escala, colores, etc.)
      });
    },

    captureAndSendAction() {
      console.log('entrar3');
      // Capturar las propiedades de transformación del cubo que el usuario haya modificado
      const data = {
        position: this.sweepPosition,
        // rotation: this.element.obj3D.rotation.clone(),
      // Otros datos que desees sincronizar (escala, colores, etc.)
      };
      console.log('data', data);
      // Enviar los datos al servidor a través de WebSockets
      this.socket.emit('action', data);
      this.clone();
    },
  },
};
</script>

<style scoped lang="scss">
.Sube {
  position: relative;
  height: 100vh;
  overflow: hidden;

  #showcase {
    max-height: 100%;
    max-width: 100%;
    height: 100vh;
    width: 100vw;
  }
}
</style>
