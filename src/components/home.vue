<template>
    <h1>This is the homepage</h1>
</template>

<script>
export default {
    name: 'HomePage',
        mounted() {
        let user=localStorage.getItem("user-info");
        if (user) {
            this.$router.push({name: 'home'});
        }
    } // mounted: kui sisse logitud, suunab home lehele
}
</script>