<template>

    <Header />

    <main class="otp-page">

        <div class="container">

            <VerifyOTPForm />

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";
import VerifyOTPForm from "@/components/auth/VerifyOTPForm.vue";

</script>

<style scoped>

.otp-page{

background:#f6f7fb;

min-height:80vh;

display:flex;

align-items:center;

padding:60px 0;

}

</style>