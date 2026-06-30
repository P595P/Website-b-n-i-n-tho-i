<template>

<div>

<h1 class="title">

Dashboard

</h1>

<div class="cards">

<DashboardCard
title="Sản phẩm"
value="245"
icon="fa-solid fa-mobile-screen"
/>

<DashboardCard
title="Đơn hàng"
value="1235"
icon="fa-solid fa-cart-shopping"
/>

<DashboardCard
title="Khách hàng"
value="560"
icon="fa-solid fa-users"
/>

<DashboardCard
title="Doanh thu"
value="2.3 Tỷ"
icon="fa-solid fa-sack-dollar"
/>

</div>

<RecentOrders/>

</div>

</template>

<script setup>

import DashboardCard from "@/components/admin/dashboard/DashboardCard.vue";

import RecentOrders from "@/components/admin/dashboard/RecentOrders.vue";

</script>

<style scoped>

.title{

font-size:32px;

margin-bottom:25px;

}

.cards{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:25px;

}

@media(max-width:1100px){

.cards{

grid-template-columns:repeat(2,1fr);

}

}

@media(max-width:700px){

.cards{

grid-template-columns:1fr;

}

}

</style>