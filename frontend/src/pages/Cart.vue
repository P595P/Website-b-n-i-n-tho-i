<template>

    <Header />

    <main class="cart-page">

        <div class="container">

            <h1 class="page-title">

                Giỏ hàng

            </h1>

            <div class="cart-layout">

                <div class="left">

                    <CartList />

                </div>

                <div class="right">

                    <CouponBox />

                    <CartSummary />

                </div>

            </div>

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";

import CartList from "@/components/cart/CartList.vue";
import CouponBox from "@/components/cart/CouponBox.vue";
import CartSummary from "@/components/cart/CartSummary.vue";

</script>

<style scoped>

.cart-page{

padding:50px 0;

background:#f6f7fb;

min-height:100vh;

}

.page-title{

font-size:36px;

font-weight:700;

margin-bottom:35px;

}

.cart-layout{

display:grid;

grid-template-columns:2fr 420px;

gap:30px;

align-items:start;

}

@media(max-width:992px){

.cart-layout{

grid-template-columns:1fr;

}

}

</style>