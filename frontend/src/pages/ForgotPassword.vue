<template>

    <Header />

    <main class="forgot-page">

        <div class="container">

            <ForgotPasswordForm />

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";

import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm.vue";

</script>

<style scoped>

.forgot-page{

background:#f6f7fb;

min-height:80vh;

display:flex;

align-items:center;

padding:60px 0;

}

</style>