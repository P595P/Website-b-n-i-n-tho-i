<template>

    <Header />

    <main class="login-page">

        <div class="container">

            <LoginForm />

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";

import LoginForm from "@/components/auth/LoginForm.vue";

</script>

<style scoped>

.login-page{

background:#f6f7fb;

min-height:80vh;

display:flex;

align-items:center;

padding:60px 0;

}

</style>