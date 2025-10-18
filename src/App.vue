<template>
  <router-view></router-view>
</template>

<script>
export default {
  name: 'App',
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

.logo {
    width: 200px;
    height: 200px;
    margin-bottom: 20px;
}

.register, .login {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.register input, .login input {
    width: 400px;
    height: 25px;
    margin-bottom: 10px;
    margin-left: auto;
    margin-right: auto;
    border: 1px solid black;
    border-radius: 4px;
}

.register button, .login button {
    width: 410px;
    height: 35px;
    background-color: black;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}
</style>
