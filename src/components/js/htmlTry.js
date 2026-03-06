export default class HtmlTry {
    inputs = {
	  name: 'CSS3DObject',
	  url: 'https://es.wikipedia.org/wiki/Wikipedia:Portada',
	  placeHolder: 'https://matterport.github.io/showcase-sdk/images/MP-logo_H_lock-RGB_white.svg',
	  visible: true,
	  width: 1280,
	  height: 1280,
	  localPosition: { x: 0, y: 0, z: 0 },
	  localRotation: { x: 0, y: 0, z: 0 },
    };

    disposables = [];

    content = '<div>'
      + '<h1>This is an H1 Element.</h1>'
      + '<span class="large">Hello Three.js cookbook</span>'
      + '<textarea> And this is a textarea</textarea>'
      + '</div>';

    // global variables, referenced from render loop
    renderer;

    scene;

    camera;

    mesh;

    cssRenderer;

    THREE;

    onInit() {
      this.THREE = this.context.three;
      this.camera = this.context.camera; // Added
	  this.scene = this.context.scene; // Added

      // Create a MESH that the CSS3DObject will 'mirror'

      // const image = document.createElement('image');
      // image.src = this.inputs.placeHolder;
      // image.crossOrigin = 'anonymous';

      this.mesh = new this.THREE.Mesh(
        new this.THREE.PlaneGeometry(this.inputs.width, this.inputs.height),
        new this.THREE.MeshBasicMaterial({
          // map: new this.THREE.TextureLoader().load(image.src),
          side: this.THREE.DoubleSide,
        }),
      );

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
      this.mesh.scale.set(0.001, 0.001, 0.001);

      this.cssRenderer = new this.THREE.CSS3DRenderer();
      this.cssRenderer.setSize(
        document.getElementById('showcase').contentWindow.innerWidth,
        document.getElementById('showcase').contentWindow.innerHeight,
      );

      this.cssRenderer.domElement.style.position = 'absolute';

      const div = document.createElement('div');
      div.setAttribute('id', this.inputs.name);
      div.classList.add('css3DElement');
      div.style.width = `${this.inputs.width}px`;
      div.style.height = `${this.inputs.height}px`;
      div.style.pointerEvents = 'none';
      div.style.backgroundColor = '#fff';

      // Create CSS3DObject and parent it under the mesh!
      const object = new this.THREE.CSS3DObject(div);
      this.mesh.add(object);
      this.cssRenderer.render(this.scene, this.camera);
      this.outputs.collider = this.mesh;
      this.outputs.objectRoot = this.mesh;
    }

  // onDestroy() {
  //   this.material.dispose();
  // }
}
