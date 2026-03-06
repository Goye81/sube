/* eslint-disable prefer-destructuring */
export default class Plane {
  inputs = {
    visible: true,
    name: '',
    url: 'https://identiatalent.com/',
    width: 3000,
    height: 2000,
    title: null,
    description: null,
    answer: null,
    choices: null,
    buttonsIDs: null,
    localPosition: { x: 0, y: 0, z: 0 },
    localRotation: { x: 0, y: 0, z: 0 },
  };

  mesh;

  cssRenderer;

  camera;

  scene;

  isVisible = true; // Variable de instancia para controlar la visibilidad del plano

  htmlElement;

  onInit() {
    const THREE = this.context.three;
    this.camera = this.context.camera;
    this.scene = this.context.scene;
    const showcase = document.querySelector('#showcase');

    const geometry = new THREE.PlaneGeometry(this.inputs.width, this.inputs.height);
    const material = new THREE.MeshBasicMaterial({
      color: 0x999999,
      opacity: 0,
      // side: THREE.DoubleSide,
      transparent: true,
      blending: THREE.NoBlending,
    });
    this.mesh = new THREE.Mesh(geometry, material);
    // is this needed?

    this.mesh.name = this.inputs.name;

    this.mesh.rotation.set(
      this.inputs.localRotation.x,
      this.inputs.localRotation.y,
      this.inputs.localRotation.z,
    );
    this.mesh.position.set(
      this.inputs.localPosition.x,
      this.inputs.localPosition.y,
      this.inputs.localPosition.z,
    );
    this.mesh.scale.set(0.0005, 0.0005, 0.0005);

    this.outputs.objectRoot = this.mesh;
    this.outputs.collider = this.mesh;
    console.log(this.mesh, 'this.mesh');

    this.cssRenderer = new THREE.CSS3DRenderer();
    this.cssRenderer.setSize(
      showcase.contentWindow.innerWidth,
      showcase.contentWindow.innerHeight,
    );
    this.cssRenderer.domElement.style.position = 'absolute';
    this.cssRenderer.domElement.style.top = 0;
    this.cssRenderer.domElement.style.pointerEvents = 'none';

    // this.context.renderer.domElement.appendChild(this.cssRenderer.domElement);
    document.querySelector('.Sube').appendChild(this.cssRenderer.domElement);
    const checkAnswer = (value, buttonId) => {
      console.log(value, buttonId);
      if (value !== this.inputs.answer) {
        document.querySelector(`#${buttonId}`).style.backgroundColor = 'red';
      } else {
        document.querySelector(`#${buttonId}`).style.backgroundColor = 'green';

        setTimeout(() => {
          this.isVisible = false; // Ocultar el plano si la respuesta es correcta
          this.mesh.visible = false;
          this.outputs.collider = null;
          this.outputs.objectRoot = null;
          this.mesh.material.dispose();
          this.mesh.geometry.dispose();
          const parentElement = this.htmlElement.parentElement;
          if (parentElement) {
            parentElement.removeChild(this.htmlElement); // Eliminar el elemento del DOM al destruir el plano
          }
        }, 1000);
      }
    };
    const div = document.createElement('div');
    const div2 = document.createElement('div');
    div2.style.marginTop = '200px';
    div.style.width = `${this.inputs.width}px`;
    div.style.height = `${this.inputs.height}px`;
    div.style.backgroundColor = '#edf2f4';
    // div.style.display = 'flex';
    // div.style.justifyContent = 'center';
    // div.style.alignItems = 'center';

    const h1 = document.createElement('h1');
    h1.innerText = this.inputs.title;
    h1.style.width = '100%';
    h1.style.textAlign = 'center';
    h1.style.color = '#3b82f6';
    h1.style.fontSize = '80px';
    h1.style.fontFamily = 'Arial';
    h1.style.fontWeight = 'bold';
    h1.style.margin = '0';
    h1.style.padding = '20px';
    h1.style.marginTop = '60px';

    const p = document.createElement('p');
    p.innerText = this.inputs.description;
    p.style.width = '100%';
    p.style.textAlign = 'center';
    p.style.color = '#8d99ae';
    p.style.fontSize = '70px';
    p.style.fontFamily = 'Arial';
    p.style.fontWeight = 'bold';
    p.style.margin = '0';
    p.style.padding = '20px';
    p.style.marginTop = '60px';

    div.appendChild(h1);
    div.appendChild(p);
    div.appendChild(div2);

    const button1 = document.createElement('button');
    button1.id = this.inputs.buttonsIDs[0];
    button1.className = 'button1';
    button1.style.width = '400px';
    button1.style.marginTop = '200px';
    button1.style.height = '200px';
    button1.innerText = this.inputs.choices[0];
    button1.style.backgroundColor = '#caf0f8';
    button1.style.color = '#3b82f6';
    button1.style.border = 'none';
    button1.style.fontSize = '60px';
    button1.style.fontFamily = 'Arial';
    button1.style.fontWeight = 'bold';
    button1.style.cursor = 'pointer';
    button1.style.transition = 'all 0.3s ease-in-out';

    button1.addEventListener('mouseenter', () => {
      button1.style.backgroundColor = '#3b82f6';
      button1.style.color = '#fff';
    });
    button1.addEventListener('mouseleave', () => {
      button1.style.backgroundColor = '#caf0f8';
      button1.style.color = '#3b82f6';
    });
    button1.addEventListener('click', (event) => {
      const valor = event.target.innerText;
      checkAnswer(valor, this.inputs.buttonsIDs[0]);
    });

    div2.appendChild(button1);

    const button2 = document.createElement('button');
    button2.id = this.inputs.buttonsIDs[1];
    button2.name = 'button2';
    button2.style.width = '400px';
    button2.style.height = '200px';
    button2.style.margin = '10px';
    button2.style.backgroundColor = '#caf0f8';
    button2.style.color = '#3b82f6';
    button2.style.border = 'none';
    button2.style.fontSize = '60px';
    button2.style.fontFamily = 'Arial';
    button2.style.fontWeight = 'bold';
    button2.style.cursor = 'pointer';
    button2.style.transition = 'all 0.3s ease-in-out';
    button2.innerText = this.inputs.choices[1];
    button2.addEventListener('mouseenter', () => {
      button2.style.backgroundColor = '#3b82f6';
      button2.style.color = '#fff';
    });
    button2.addEventListener('mouseleave', () => {
      button2.style.backgroundColor = '#caf0f8';
      button2.style.color = '#3b82f6';
    });
    button2.addEventListener('click', (event) => {
      const valor = event.target.innerText;
      checkAnswer(valor, this.inputs.buttonsIDs[1]);
    });
    div2.appendChild(button2);

    const button3 = document.createElement('button');
    button3.id = this.inputs.buttonsIDs[2];
    button3.name = 'button3';
    button3.style.width = '400px';
    button3.style.height = '200px';
    button3.style.margin = '10px';
    button3.style.backgroundColor = '#caf0f8';
    button3.style.color = '#3b82f6';
    button3.style.border = 'none';
    button3.style.fontSize = '60px';
    button3.style.fontFamily = 'Arial';
    button3.style.fontWeight = 'bold';
    button3.style.cursor = 'pointer';
    button3.style.transition = 'all 0.3s ease-in-out';
    button3.innerText = this.inputs.choices[2];
    button3.addEventListener('mouseenter', () => {
      button3.style.backgroundColor = '#3b82f6';
      button3.style.color = '#fff';
    });
    button3.addEventListener('mouseleave', () => {
      button3.style.backgroundColor = '#caf0f8';
      button3.style.color = '#3b82f6';
    });
    button3.addEventListener('click', (event) => {
      const valor = event.target.innerText;
      // llame a la función checkAnswer() cuando se haga clic en el botón 3
      checkAnswer(valor, this.inputs.buttonsIDs[2]);
    });
    div2.appendChild(button3);

    const button4 = document.createElement('button');
    button4.id = this.inputs.buttonsIDs[3];
    button4.name = 'button4';
    button4.style.width = '400px';
    button4.style.height = '200px';
    button4.style.margin = '10px';
    button4.style.backgroundColor = '#caf0f8';
    button4.style.color = '#3b82f6';
    button4.style.border = 'none';
    button4.style.fontSize = '60px';
    button4.style.fontFamily = 'Arial';
    button4.style.fontWeight = 'bold';
    button4.style.cursor = 'pointer';
    button4.style.transition = 'all 0.3s ease-in-out';
    button4.innerText = this.inputs.choices[3];
    button4.addEventListener('mouseenter', () => {
      button4.style.backgroundColor = '#3b82f6';
      button4.style.color = '#fff';
    });
    button4.addEventListener('mouseleave', () => {
      button4.style.backgroundColor = '#caf0f8';
      button4.style.color = '#3b82f6';
    });
    button4.addEventListener('click', (event) => {
      const valor = event.target.innerText;
      checkAnswer(valor, this.inputs.buttonsIDs[3]);
    });
    div2.appendChild(button4);
    // const iframe = document.createElement('iframe');
    // iframe.style.width = `${this.inputs.width}px`;
    // iframe.style.height = `${this.inputs.height}px`;
    // iframe.style.border = 'none';
    // iframe.style.backgroundColor = 'transparent';
    // iframe.src = this.inputs.url;
    // div.append(iframe);

    // Create CSS3DObject and parent it under the mesh!
    // const title = new THREE.CSS3DObject(h1);

    this.htmlElement = div; // Asigna el elemento HTML al htmlElement
    const object = new THREE.CSS3DObject(div);
    this.mesh.add(object);
    this.cssRenderer.render(this.scene, this.camera);
  }

  events = {
    // All available events
    'INTERACTION.CLICK': true,
    'INTERACTION.DRAG': true,
    'INTERACTION.DRAG_BEGIN': true,
    'INTERACTION.DRAG_END': true,
    'INTERACTION.HOVER': true,
    'INTERACTION.KEY': true,
    'INTERACTION.LONG_PRESS_END': true,
    'INTERACTION.LONG_PRESS_START': true,
    'INTERACTION.MULTI_SWIPE': true,
    'INTERACTION.MULTI_SWIPE_END': true,
    'INTERACTION.PINCH': true,
    'INTERACTION.PINCH_END': true,
    // 'INTERACTION.POINTER_BUTTON': true,
    // 'INTERACTION.POINTER_MOVE': true,
    'INTERACTION.ROTATE': true,
    'INTERACTION.ROTATE_END': true,
    'INTERACTION.SCROLL': true,
  }

  emits = {
    css3devents: true,
  }

  onTick = () => {
    // controls.update();
    // console.log(delta);
    if (this.isVisible) {
      this.cssRenderer.render(this.scene, this.camera);
    }
  }

  onEvent(eventType, data) {
    // Send a notification to app.js where events are bound by addEmitPath
    // console.log(eventType);
    if (eventType === 'INTERACTION.CLICK') {
      console.log('Click', data);
      this.emit('css3devents', data);
    }
    // if (eventType === 'INTERACTION.HOVER') {
    //   if (data.hover === true) {
    //     this.sdk.Pointer.setVisible(false);
    //   } else {
    //     this.sdk.Pointer.setVisible(true);
    //   }
    // }
  }

  onInputsUpdated() {
    console.log('Inputs updated', this);
  }

  onDestroy() {
    this.outputs.collider = null;
    this.outputs.objectRoot = null;
    this.mesh.material.dispose();
    this.mesh.geometry.dispose();
    this.isVisible = false;
    const parentElement = this.htmlElement.parentElement;
    if (parentElement) {
      parentElement.removeChild(this.htmlElement); // Eliminar el elemento del DOM al destruir el plano
    }
  }
}
