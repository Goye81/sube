import Helvetika from '@/assets/fonts/helvetiker_regular.typeface.json';

export default class Text {
  inputs = {
    text: '',
    font: Helvetika,
    color: 0xffffff,
    id: '',
    name: '',
  };

  shape

  geometry

  text

  extrudeSettings

  socket

  onInit() {
    const THREE = this.context.three;
    const loader = new THREE.FontLoader();
    const font = loader.parse(this.inputs.font);

    // const color = '#ff5733';

    const matLite = new THREE.MeshPhongMaterial({
      color: this.inputs.color,
      flatShading: true,
      transparent: true,
      opacity: 1,
      side: THREE.DoubleSide,
    });

    this.extrudeSettings = {
      depth: 0.4,
      bevelEnabled: true,
      bevelThickness: 0,
      bevelSize: 0,
    };

    this.shapes = font.generateShapes(this.inputs.text, 2.5);
    console.log('sahpe', this.shapes);
    // console.log('shape', this.extrudeSettings);

    this.geometry = new THREE.ExtrudeGeometry(this.shapes, this.extrudeSettings);

    this.text = new THREE.Mesh(this.geometry, matLite);
    // console.log('text', this.text);
    // const q = this.context.camera.quaternion;
    // this.text.onBeforeRender = () => {
    //   this.text.quaternion.copy(q);
    // };

    this.outputs.objectRoot = this.text;
    this.outputs.collider = this.text;
  }
}
