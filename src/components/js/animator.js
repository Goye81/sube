export default class Animator {
    inputs = {
      object: null,
      clip: null,
      animationSpeed: 0.01,
    }

    mixer;

    clipAction;

    onInit() {
      if (!this.inputs.object) return;
      this.setModelAnimation(this.inputs.object, '');
    }

    onInputsUpdated(oldInputs) {
      if (!this.inputs.object) return;
      if (oldInputs.clip !== this.inputs.clip || !this.mixer) {
        this.setModelAnimation(this.inputs.object, this.inputs.clip);
      }
    }

    onTick() {
      if (this.mixer) {
        this.mixer.update(this.inputs.animationSpeed);
      }
    }

    // eslint-disable-next-line class-methods-use-this
    onDestroy() {}

    setModelAnimation(object, clipName) {
      const THREE = this.context.three;
      this.mixer = new THREE.AnimationMixer(object);
      // eslint-disable-next-line max-len
      this.clipAction = this.mixer.clipAction(THREE.AnimationClip.findByName(this.findAnimations(object), clipName));
      this.clipAction.stop();
    }

    setModelGetAnimation(object, clipName) {
      const THREE = this.context.three;
      this.mixer = new THREE.AnimationMixer(object);
      // eslint-disable-next-line max-len
      this.clipAction = this.mixer.clipAction(THREE.AnimationClip.findByName(this.findAnimations(object), clipName));
      this.clipAction.setLoop(THREE.LoopOnce);
      this.clipAction.clampWhenFinished = true;
      setTimeout(() => {
        this.clipAction.play();
      }, 1000);
    }

    // eslint-disable-next-line class-methods-use-this
    findAnimations(object) {
      const animations = [];
      object.traverse((obj) => {
        if (obj.animations) {
          obj.animations.forEach((anim) => animations.push(anim));
        }
      });
      return animations;
    }

    activeAnimation() {
      this.setModelGetAnimation(this.inputs.object, 'polySurface1|polySurface1Action.001');
    }
}
