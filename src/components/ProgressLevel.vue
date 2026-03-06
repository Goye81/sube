<template>
  <div class="contenedor">
    <div class="progress-contenedor">
      <div v-for="(level, index) in levels" :key="index">
        <div class="progress" :class="{ active: level === currentLevel }" :style="{ width: progressWidth + '%'}"></div>
        <div class="circulo" :class="[{ active: level === currentLevel && percentage < 100}, { previous: percentage == 100 || level < currentLevel}]">
          {{ level }}
        </div>

      </div>
    </div>
  </div>
</template>

<script>
export default {

  props: {
    levels: {
      type: Array,
    },
    currentLevel: {
      type: Number,
      default: 1,
    },
    percentage: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {

    };
  },
  computed: {
    progressWidth() {
      const index = this.levels.indexOf(this.currentLevel);
      const fraction = index / (this.levels.length - 1);
      return fraction * 100;
    },

  },
};
</script>

  <style scoped lang="scss">
.contenedor {
  position: absolute;
  padding: 10px 0;
  top: 0;
  left: 50%;
  transform: translate(-50%, 0);

}

.progress-contenedor {
  display: flex;
  justify-content: space-between;
  position: relative;
  max-width: 100%;
  width: 350px;
}
.progress-contenedor::before {
  content: "";
  background-color: #e0e0e0;
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  height: 4px;
  width: 100%;
  z-index: -1;
  transition: 0.4s ease;
}

.progress {
  background-color: #3498db;
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  height: 4px;
  width: 0%;
  z-index: -1;
  transition: .4s ease;
}

.progress.active {
  background-color: #3498db;
  transition-delay: .4s;
}

.circulo {
  background-color: #fff;
  color: #999;
  border-radius: 50%;
  height: 30px;
  width: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid #e0e0e0;
  transition: 0.2s ease;
}

.circulo.active {
  border-color: #13b111;
  background-color: #13b111;
  color: white;
  border: 3px solid white;
  transition-delay: .3s;
}

.previous {
  background-color: #3498db;
  border-color: #3498db;
  color: white;
  border: 3px solid white;
  transition: 0.2s ease;
}
</style>
