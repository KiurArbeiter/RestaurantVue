<template>
<img class="logo" src="../assets/A 400x400 logo with a fork and knife image and restaurant name is _TEST_.jpg" alt="">
<h1>Sign up</h1>
<div class="register">
    <input type="text" v-model="name" placeholder="Username" />
    <input type="email" v-model="email" placeholder="Email" />
    <input type="password" v-model="password" placeholder="Password" />
    <button v-on:click="register">Register</button>
    <p>
        <router-link to="/login">Log in</router-link>
    </p>
</div>
</template>

<script>
import axios from 'axios'

export default {
    name: 'SignUp',
    data() {
        return {
            name: '',
            email: '',
            password: ''
        }
    },
    methods: {
        async register() {
            let result = await axios.post("http://localhost:3000/users", {
                email: this.email,
                name: this.name,
                password: this.password
            });

            console.log(result);
            if (result.status === 201) {
                localStorage.setItem("user-info", JSON.stringify(result.data));
                this.$router.push({name: 'home'});
            }
        }
    },
    mounted() {
         //jätab useri meelde: inspect -> application -> local storage ja suunab kodulehele kui sisse logitud
        let user=localStorage.getItem("user-info");
        if (user) {
            this.$router.push({name: 'home'});
        }
    }
}
</script>

<style>
.logo {
    width: 200px;
    height: 200px;
    margin-bottom: 20px;
}

.register {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.register input {
    width: 400px;
    height: 25px;
    margin-bottom: 10px;
    margin-left: auto;
    margin-right: auto;
    border: 1px solid black;
    border-radius: 4px;
}

.register button {
    width: 410px;
    height: 35px;
    background-color: black;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}
</style>