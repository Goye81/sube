<template>
  <!-- <router-view/> -->
  <div id="app">
    <Sube/>
  </div>
</template>

<script>
import Sube from '@/views/Sube.vue';
// import Home from '@/views/Home.vue';

export default {
  components: {
    Sube,
    // Home,
  },
};
</script>

<style lang="scss">

* {
  box-sizing: border-box;
}

body{
  margin:0;
}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

</style>
