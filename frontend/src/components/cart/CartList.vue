<template>

<div class="box">

    <CartItem
        v-for="item in cart"
        :key="item.id"
        :item="item"
    />

</div>

</template>

<script setup>

import CartItem from "./CartItem.vue";

import cart from "@/data/mock/cart";

</script>

<style scoped>

.box{

background:white;

padding:30px;

border-radius:20px;

}

</style>