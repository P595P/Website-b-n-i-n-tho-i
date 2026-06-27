<template>
    <section class="flash-sale">

        <div class="container">

            <div class="flash-header">

                <div class="title">
                    🔥 Flash Sale
                </div>

                <div class="countdown">

                    <span>{{ hours }}</span>

                    <span>{{ minutes }}</span>

                    <span>{{ seconds }}</span>

                </div>

            </div>

            <div class="product-grid">

                <ProductCard
                    v-for="product in products"
                    :key="product.id"
                    :product="product"
                />

            </div>

        </div>

    </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

import ProductCard from "@/components/product/ProductCard.vue";

import iphone16Pro from "@/assets/products/iphone16pro.png";
import iphone16 from "@/assets/products/iphone16.png";
import samsungS25 from "@/assets/products/s25ultra.png";
import xiaomi15 from "@/assets/products/xiaomi15.png";

const products = [

    {
        id: 1,
        name: "iPhone 16 Pro Max 256GB",
        price: "29.990.000₫",
        oldPrice: "34.990.000₫",
        discount: 15,
        image: iphone16Pro,
    },

    {
        id: 2,
        name: "iPhone 16 128GB",
        price: "21.990.000₫",
        oldPrice: "24.990.000₫",
        discount: 12,
        image: iphone16,
    },

    {
        id: 3,
        name: "Samsung Galaxy S25 Ultra",
        price: "27.990.000₫",
        oldPrice: "31.990.000₫",
        discount: 13,
        image: samsungS25,
    },

    {
        id: 4,
        name: "Xiaomi 15 Pro",
        price: "18.990.000₫",
        oldPrice: "21.990.000₫",
        discount: 10,
        image: xiaomi15,
    }

];

const hours = ref("05");
const minutes = ref("18");
const seconds = ref("23");

let timer = null;

onMounted(() => {

    timer = setInterval(() => {

        let h = Number(hours.value);
        let m = Number(minutes.value);
        let s = Number(seconds.value);

        if (h === 0 && m === 0 && s === 0) {

            clearInterval(timer);

            return;

        }

        if (s > 0) {

            s--;

        } else {

            s = 59;

            if (m > 0) {

                m--;

            } else {

                m = 59;

                if (h > 0) {

                    h--;

                }

            }

        }

        hours.value = String(h).padStart(2, "0");
        minutes.value = String(m).padStart(2, "0");
        seconds.value = String(s).padStart(2, "0");

    }, 1000);

});

onUnmounted(() => {

    clearInterval(timer);

});
</script>

<style scoped>

.flash-sale {

    padding: 60px 0;

}

.flash-header {

    display: flex;

    justify-content: space-between;

    align-items: center;

    margin-bottom: 35px;

}

.title {

    font-size: 34px;

    font-weight: 700;

    color: #222;

}

.countdown {

    display: flex;

    gap: 10px;

}

.countdown span {

    width: 48px;

    height: 48px;

    display: flex;

    align-items: center;

    justify-content: center;

    background: #ff3b30;

    color: white;

    border-radius: 10px;

    font-weight: 700;

    font-size: 18px;

}

.product-grid {

    display: grid;

    grid-template-columns: repeat(4, 1fr);

    gap: 25px;

}

@media (max-width:1200px){

.product-grid{

grid-template-columns:repeat(3,1fr);

}

}

@media (max-width:992px){

.product-grid{

grid-template-columns:repeat(2,1fr);

}

}

@media (max-width:576px){

.flash-header{

flex-direction:column;

align-items:flex-start;

gap:20px;

}

.product-grid{

grid-template-columns:1fr;

}

}

</style>