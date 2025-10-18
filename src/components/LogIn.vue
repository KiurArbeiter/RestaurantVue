<template>
    <div class="login">
        <img class="logo" src="../assets/A 400x400 logo with a fork and knife image and restaurant name is _TEST_.jpg" alt="Logo">
        <h1>Login</h1>
        <input v-model="email" type="text" placeholder="Email">
        <input v-model="password" type="password" placeholder="Password">
        <button v-on:click="login">Log In</button>
        <p>
        <router-link to="/signup">Sign up</router-link>
    </p>
    </div>
</template>

<script>
import axios from 'axios';
export default {
    name: 'LogIn',
    data() {
        return {
            email: '',
            password: ''
        }
    },
    methods: {
        async login() {
            try {
                let result = await axios.get(`http://localhost:3000/users?email=${this.email}&password=${this.password}`)
                console.log(result);

                if (result.status === 200 && result.data.length > 0) {
                    localStorage.setItem("user-info", JSON.stringify(result.data[0])); 
                    this.$router.push({ name: 'home' }); 
                } else {
                    alert("Email or password is incorrect");
                }
            } catch (error) {
                console.error(error);
                alert("Network error, please try again");
            }
        }
    },
    mounted() {
        // Viib kodulehele, kui kasutaja on juba sisse logitud
        let user = localStorage.getItem("user-info");
        if (user) {
            this.$router.push({ name: 'home' });
        }
    }
}
</script>

<style>

</style>
