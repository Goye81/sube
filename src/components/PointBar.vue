<!-- eslint-disable vue/no-deprecated-filter -->
<template>
    <div class="PointBar">
        <div class="panel">
      <div class="time">
        <img
          class="icon"
          :src="require(`@/assets/images/stopwatch.svg`)"
          alt=""
        />
        <div>
          <span class="minute">{{ minutes  }}</span>:<span class="second">{{ seconds  }}</span>
        </div>
      </div>

      <div class="points">
        <img class="icon" :src="require(`@/assets/images/coins.svg`)" alt="" />
        {{ points }}
      </div>
      <ProgressRing
      :percentage="percentage"
      />
    </div>
    <!-- <div class="progress-bar blue stripes shine">
      <span class="progress-percent" :style="{ width: `${percentage}%` }"
        >{{ percentage }}%</span
      >
    </div> -->
    <ResultModal
        v-if="resultVisible"
        :points="points"
        :elapsedTime="elapsedTime"
        />
  </div>
</template>

<script>
import ProgressRing from '@/components/ProgressRing.vue';
import ResultModal from '@/components/ResultModal.vue';

export default {
  components: {
    ProgressRing,
    ResultModal,
  },
  filters: {
    formatTime(value) {
      return value < 10 ? `0${value}` : value;
    },
  },

  props: {
    points: {
      type: Number,
      default: 0,
    },
    percentage: {
      type: Number,
      default: 0,
    },
    failed: {
      type: Boolean,
      default: false,
    },
    finish: {
      type: Boolean,
      default: false,
    },
    resultVisible: {
      type: Boolean,
      default: false,
    },
  },

  data() {
    return {
      currentTime: 0,
      clock: undefined,
      currentTimeFinish: undefined,
    };
  },

  computed: {
    seconds() {
      const seconds = Math.floor(this.currentTime % 1000);
      const remainingSeconds = seconds % 60;
      return remainingSeconds.toString().padStart(2, '0');
    },

    minutes() {
      return Math.floor(this.currentTime / 60).toString().padStart(2, '0');
    },
    elapsedTime() {
      if (this.currentTimeFinish) {
        const seconds = Math.floor(this.currentTimeFinish % 1000);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
      }
      return '00:00';
    },
  },

  watch: {
    currentTime(newValue) {
      if (newValue) {
        this.$emit('time', this.currentTime);
      }
    },

    failed(newValue) {
      if (newValue) this.currentTime += 10;
    },

    finish(newValue) {
      if (newValue) clearInterval(this.clock);
    },

    percentage(newValue) {
      if (newValue === 100) {
        this.currentTimeFinish = this.currentTime;
        console.log(this.currentTimeFinish);
      }
    },
  },

  async mounted() {
    await this.startTimer();
  },
  methods: {
    async startTimer() {
      if (!this.finish) {
        this.clock = setInterval(() => {
          this.currentTime += 1;
        }, 1000);
      }
      // if (this.finish) {
      //   this.currentTime = 0;
      // }
    },
  },
};
</script>

  <style scoped lang="scss">

.PointBar {
  // max-width: 250px;
  // width: 100%;
  position: absolute;
  right: 0.5rem;
  top: 0.5rem;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 0.25rem;

  .panel {
    padding: 0.75rem 1rem;
    // padding-right: 1.5rem;
    backdrop-filter: blur(3px);
    background: rgb(67 67 67 / 77%);
    border-radius: 50px;
    font-size: 20px;
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .icon {
    width: 18px;
  }

  .time {
    color: hsl(210, 15%, 92%);
  }

  .points {
    color: hsl(210, 17%, 95%);
  }

  .points,
  .time {
    display: grid;
    grid-template-columns: auto 1fr;
    text-align: left;
    align-items: center;
    gap: 0.5rem;
  }

  .progress-bar {
    background-color: #e1dddd;
    height: 25px;
    padding: 5px;
    width: 150px;
    margin: 1rem;
    border-radius: 5px;
    box-shadow: 0 1px 5px #000 inset, 0 1px 0 #444;
  }
    .progress-percent {
      display: block;
      height: 100%;
      border-radius: 3px;
      box-shadow: 0 1px 0 rgba(255, 255, 255, 0.5) inset;
      transition: width 0.4s ease-in-out;
      background-color: #2885dd;
    }

    .blue .progress-percent {
        background-color: #2885dd;
    }

    .stripes .progress-percent {
      background-size: 30px 30px;
      background-image: linear-gradient(
        135deg,
        rgba(255, 255, 255, 0.15) 25%,
        transparent 25%,
        transparent 50%,
        rgba(255, 255, 255, 0.15) 50%,
        rgba(255, 255, 255, 0.15) 75%,
        transparent 75%,
        transparent
      );

      animation: animate-stripes 3s linear infinite;
    }

    @keyframes animate-stripes {
      0% {
        background-position: 0 0;
      }
      100% {
        background-position: 60px 0;
      }
    }
    .shine .progress-percent {
      position: relative;
    }

    .shine .progress-percent::after {
      content: "";
      opacity: 0;
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background: #fff;
      border-radius: 3px;
      animation: animate-shine 2s ease-out infinite;
    }

    @keyframes animate-shine {
      0% {
        opacity: 0;
        width: 0;
      }
      50% {
        opacity: 0.5;
      }
      100% {
        opacity: 0;
        width: 95%;
      }
    }
  }

</style>
