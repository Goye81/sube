<template>
  <div class="NamePanel">
    <div class="main-container">
      <div class="text">
        <h3 class="mission">
          Entorno inmersivo de Sube
        </h3>
        <div class="input-name">
          <label for="username" class="main-text">
            Introduce tu nombre
          <input
            v-model="username"
            type="text"
          >
        </label>
        </div>
        <div class="select-color">
          <label for="colorIndex" class="main-text">
            Elige tu color
            <!-- <input
            id="sel"
            v-model="color"
            type="color"
          > -->
          <select
            id="sel"
            v-model="colorIndex"
          >
            <option
              v-for="(option, i) in colors"
              :key="i"
              :value="i"
            >
              {{ option }}
            </option>
          </select>
        </label>
        </div>
        <p class="please">
          Muchas gracias y esperamos que disfrutes de la experiencia
        </p>
      </div>

      <BaseButton
        :text="text"
        @close="getSelectValue"
      />
    </div>
  </div>
</template>

<script>
import BaseButton from '@/components/common/BaseButton.vue';

export default {
  components: {
    BaseButton,
  },

  data() {
    return {
      text: 'Login',
      username: '',
      colorIndex: undefined,
      color: undefined,
      colors: ['Rojo', 'Azul', 'Verde', 'Violeta', 'Negro', 'Amarillo'],
    };
  },

  methods: {
    getSelectValue() {
      switch (this.colorIndex) {
        case 0:
          this.color = 'red';
          break;
        case 1:
          this.color = 'blue';
          break;
        case 2:
          this.color = 'green';
          break;
        case 3:
          this.color = 'fuchsia';
          break;
        case 4:
          this.color = 'black';
          break;
        case 5:
          this.color = 'yellow';
          break;
        default:
          this.color = 'yellow';
      }
      this.$emit('login', this.username, this.color);
    },
  },
};
</script>

<style scoped lang="scss">
.NamePanel {
  // max-width: 45%;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
  display: grid;
  place-content: center;
  font-size: 24px;
  .main-container {
    border: 2px solid;
    box-shadow: 0 10px 20px hsla(0, 0%, 0%, 0.15), 0 3px 6px hsla(0, 0%, 0%, 0.1);
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(3px);
    border-radius: 10px;
    max-width: 1000px;
    padding: 2rem 3rem;

    .text{
      text-align: justify;
      margin-bottom: 2rem;

      .mission{
        text-transform: uppercase;
        border-bottom: 1px solid hsl(210, 14%, 83%);
        padding-bottom: 1rem;
        margin-bottom: 1rem;
        color: adjust-color(hsl(199deg, 99%, 48%), $lightness: -10%);
        text-align: center;
        letter-spacing: 1px;
      }
      .input-name{
        .main-text{
          margin-bottom: 10px;
        }
        input{
          border: adjust-color(hsl(199deg, 99%, 48%), $lightness: -10%) solid 2px;
          border-radius: 50px;
          padding: .2rem .4rem;
          height: 29px;
          outline: none;
        }
      }
      .select-color{
        margin-top: 15px;
        .main-text{
          margin-bottom: 10px;
        }
        select{
          border: solid 2px adjust-color(hsl(199deg, 99%, 48%), $lightness: -10%);
          border-radius: 50px;
          padding: .2rem .4rem;
          height: 30px;
          width: 200px;
          outline: none;
        }
      }
    }
  }
}
</style>
