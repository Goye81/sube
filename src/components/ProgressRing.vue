<template>
  <div class="container">
     <div class="circular-progress"  :style="{ 'background': gradient }" >
         <span class="progress-value">{{ percentage }}%</span>
     </div>
  </div>
</template>

<script>
export default {
  props: {
    percentage: {
      type: Number,
      default: 0,
    },
  },

  data() {
    return {
      count: 0,
    };
  },

  computed: {
    gradient() {
      const deg = (this.percentage / 100) * 360;
      return `conic-gradient(${this.getColor(this.percentage)} ${deg}deg, #ededed 0deg)`;
    },
  },
  methods: {
    getColor(percentage) {
      if (percentage < 50) {
        return `#F44336 ${percentage}deg`;
      }
      if (percentage < 75) {
        return `#FFEB3B ${percentage}deg`;
      }
      return `#4CAF50 ${percentage}deg`;
    },
  },
};
</script>

<style scoped lang="scss">
.container {
    display: flex;
    border-radius: 8px;
    flex-direction: column;
    align-items: center;
}

.circular-progress {
    position: relative;
    height: 50px;
    width: 50px;
    border-radius: 50%;
    background: conic-gradient(#3498db 3.6deg, #ededed 0deg);
    display: flex;
    align-items: center;
    justify-content: center;
}

.circular-progress::before {
    content: "";
    position: absolute;
    height: 30px;
    width: 30px;
    border-radius: 50%;
    background-color: #fff;
}
.progress-value {
 position: relative;
 font-size: 12px;
 font-weight: 600;
 color: #3498db;
}
</style>
