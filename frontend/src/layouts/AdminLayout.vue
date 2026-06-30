<template>

    <div class="admin-layout">

        <AdminSidebar />

        <div class="admin-content">

            <AdminHeader />

            <main class="page-content">

                <RouterView />

            </main>

        </div>

    </div>

</template>

<script setup>

import AdminSidebar from "@/components/admin/common/AdminSidebar.vue";
import AdminHeader from "@/components/admin/common/AdminHeader.vue";

</script>

<style scoped>

.admin-layout{

display:flex;

min-height:100vh;

background:#f5f7fb;

}

.admin-content{

flex:1;

display:flex;

flex-direction:column;

}

.page-content{

padding:30px;

}

</style>