export default class GltfLoader {
  constructor() {
    this.inputs = {
      url: '',
    };
  }

      onInit = () => {
        const THREE = this.context.three;
        const loader = new THREE.GLTFLoader();
        loader.load(this.inputs.url, this.onLoaded, undefined);
      }

      onLoaded = (gltf) => {
        const THREE = this.context.three;
        this.mixer = new THREE.AnimationMixer(gltf.scene);
        const action = this.mixer.clipAction(gltf.animations[0]);
        action.play();

        this.outputs.objectRoot = gltf.scene;
      }

      onTick = (delta) => {
        if (this.mixer) {
          this.mixer.update(delta * 0.001);
        }
      }
}
