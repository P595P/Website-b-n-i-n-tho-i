<template>

    <Header />

    <main class="register-page">

        <div class="container">

            <RegisterForm />

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";

import RegisterForm from "@/components/auth/RegisterForm.vue";

</script>

<style scoped>

.register-page{

background:#f6f7fb;

min-height:80vh;

display:flex;

align-items:center;

padding:60px 0;

}

</style>