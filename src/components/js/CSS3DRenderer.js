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

    THREE;

    onInit() {
      this.THREE = this.context.three;
      this.camera = this.context.camera; // Added
	  this.scene = this.context.scene; // Added

      // Create a MESH that the CSS3DObject will 'mirror'

      const image = document.createElement('image');
      image.src = this.inputs.placeHolder;
      image.crossOrigin = 'anonymous';

      this.mesh = new this.THREE.Mesh(
        new this.THREE.PlaneGeometry(this.inputs.width, this.inputs.height),
        new this.THREE.MeshBasicMaterial({
          map: new this.THREE.TextureLoader().load(image.src),
          transparent: true,
          needsUpdate: true,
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

      this.outputs.objectRoot = this.mesh;
      this.outputs.collider = this.mesh;

      this.cssRenderer = new this.THREE.CSS3DRenderer();
      this.cssRenderer.setSize(
        document.getElementById('showcase').contentWindow.innerWidth,
        document.getElementById('showcase').contentWindow.innerHeight,
      );

      this.cssRenderer.domElement.style.position = 'absolute';

      // this.cssRenderer.domElement.style.top = 0;
      // this.cssRenderer.domElement.style.left = 0;
      // this.cssRenderer.domElement.style.right = 0;
      // this.cssRenderer.domElement.style.bottom = 0;
      // this.cssRenderer.domElement.style.width = '100%';
      // this.cssRenderer.domElement.style.height = '100%';
      // this.cssRenderer.domElement.style.zIndex = 1000;
      // this.cssRenderer.domElement.style.pointerEvents = 'none';

      document.getElementById('showcase').contentWindow.document.body.appendChild(this.cssRenderer.domElement);

      // Create a CSS3DObject and add it to the CSS3DRenderer scene

      const iframe = document.createElement('iframe');
      iframe.src = this.inputs.url;
      iframe.width = this.inputs.width;
      iframe.height = this.inputs.height;
      iframe.style.border = 'none';

      // const css3dObject = new this.THREE.CSS3DObject(iframe);
    }

  // onDestroy() {
  //   this.material.dispose();
  // }
}
