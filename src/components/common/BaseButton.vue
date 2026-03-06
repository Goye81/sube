<template>
  <div class="BaseButton">
    <button
      type="button"
      class="button"
      @click="clickButton"
    >
      {{ text }}
    </button>
  </div>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      required: true,
    },
  },

  methods: {
    clickButton() {
      this.$emit('close');
    },
  },
};
</script>

<style scoped lang="scss">
.BaseButton{
  .button{
    background-color: hsl(199deg, 99%, 48%);
    padding: 1rem 2rem;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-size: 15px;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 1rem;
    transition: all .3s ease;

    &:hover{
      cursor: pointer;
      background: adjust-color(hsl(199deg, 99%, 48%), $lightness: 15%);
    }
  }
}

</style>
