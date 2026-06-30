<template>

    <Header />

    <main class="profile-page">

        <div class="container profile-layout">

            <ProfileSidebar />

            <ProfileDashboard />

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";

import ProfileSidebar from "@/profile/ProfileSidebar.vue";
import ProfileDashboard from "@/pages/ProfileDashboard.vue";

</script>

<style scoped>

.profile-page{

background:#f6f7fb;

padding:40px 0 70px;

min-height:80vh;

}

.profile-layout{

display:grid;

grid-template-columns:280px 1fr;

gap:30px;

}

@media(max-width:992px){

.profile-layout{

grid-template-columns:1fr;

}

}

</style>