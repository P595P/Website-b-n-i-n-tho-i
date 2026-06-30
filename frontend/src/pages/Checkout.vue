<template>

    <Header />

    <main class="checkout-page">

        <div class="container">

            <h1 class="page-title">

                Thanh toán

            </h1>

            <div class="checkout-layout">

                <div class="left">

                    <ShippingForm />

                    <ShippingMethod />

                    <PaymentMethod />

                </div>

                <div class="right">

                    <OrderSummary />

                </div>

            </div>

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";

import ShippingForm from "@/components/checkout/ShippingForm.vue";
import ShippingMethod from "@/components/checkout/ShippingMethod.vue";
import PaymentMethod from "@/components/checkout/PaymentMethod.vue";
import OrderSummary from "@/components/checkout/OrderSummary.vue";

</script>

<style scoped>

.checkout-page{

padding:50px 0;

background:#f6f7fb;

min-height:100vh;

}

.page-title{

font-size:36px;

font-weight:700;

margin-bottom:35px;

}

.checkout-layout{

display:grid;

grid-template-columns:2fr 420px;

gap:30px;

align-items:start;

}

@media(max-width:992px){

.checkout-layout{

grid-template-columns:1fr;

}

}

</style>