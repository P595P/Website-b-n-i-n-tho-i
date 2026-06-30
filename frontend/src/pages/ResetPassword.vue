<template>

    <Header />

    <main class="reset-page">

        <div class="container">

            <ResetPasswordForm />

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";

import ResetPasswordForm from "@/components/auth/ResetPasswordForm.vue";

</script>

<style scoped>

.reset-page{

background:#f6f7fb;

min-height:80vh;

display:flex;

align-items:center;

padding:60px 0;

}

</style>