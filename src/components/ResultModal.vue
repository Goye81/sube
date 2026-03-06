<template>
  <div class="modal-wrapper" @click="$emit('close')">
    <div class="modal-box">
      <div class="modal-header">
        <h3 class="modal-title">
          Felicidades has completado todos los niveles!!
        </h3>
        <!-- <button @click="$emit('close')" class="modal-close-button">&times;</button> -->
      </div>
      <div class="modal-body">
        <slot />
      </div>
      <div class="modal-content">
        <p>Puntos totales alcanzados: {{points}}</p>
        <p>Tiempo transcurrido: {{elapsedTime}}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    points: {
      type: Number,
      default: 0,
    },
    elapsedTime: {
      type: Function,
    },
  },
};
</script>

  <style scoped lang="scss">
.modal-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  animation: fadeIn 0.5s ease;
}

.modal-box {
  background-color: white;
  border-radius: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.25);
  width: 600px;
  height: 250px;
  padding: 20px;
  animation: slideIn 0.5s ease;
  border: solid 2px #2885dd;
}

.modal-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.modal-title {
  text-transform: uppercase;
  color: #2885dd;
  text-align: center;
  letter-spacing: 2px;
  font-family: sans-serif;
  font-size: 20px;
  padding-bottom: 1rem;
  border-bottom: 1px solid #2885dd;
  width: 80%;
}
.modal-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;;
}
</style>
