<template>
  <div class="modal-wrapper" @click="$emit('close')">
    <div class="modal-box">
      <div class="modal-header">
        <h3 class="modal-title">Bienvenid@ a SUBE</h3>
        <!-- <button @click="$emit('close')" class="modal-close-button">&times;</button> -->
      </div>
      <div class="modal-body">
        <slot />
      </div>
      <div class="modal-footer">
        <button class="start-button">Empezar</button>
      </div>
    </div>
  </div>
</template>

<script>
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
  font-size: 30px;
  padding-bottom: 1rem;
  border-bottom: 1px solid #2885dd;
  width: 80%;
}

.modal-close-button {
  background-color: transparent;
  border: 0;
  font-size: 24px;
  cursor: pointer;
  position: absolute;
  top: 20px;
  right: 20px;
}

.modal-footer {
  display: flex;
  justify-content: center;
}

.start-button {
  font-size: 18px;
  letter-spacing: 2px;
  text-transform: uppercase;
  display: inline-block;
  text-align: center;
  font-weight: bold;
  padding: 0.7em 2em;
  border: 3px solid #2885dd;
  border-radius: 10px;
  position: relative;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.1);
  color: #2885dd;
  text-decoration: none;
  transition: 0.3s ease all;
  z-index: 1;
}

.start-button:before {
  transition: 0.5s all ease;
  position: absolute;
  top: 0;
  left: 50%;
  right: 50%;
  bottom: 0;
  opacity: 0;
  content: "";
  background-color: #2885dd;
  z-index: -1;
}

.start-button:hover,
.start-button:focus {
  color: white;
}

.start-button:hover:before,
.start-button:focus:before {
  transition: 0.5s all ease;
  left: 0;
  right: 0;
  opacity: 1;
}

button:active {
  transform: scale(0.9);
}

@keyframes slideIn {
  from {
    transform: translateY(-50%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
