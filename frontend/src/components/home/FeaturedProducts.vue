<template>
    <section class="featured">

        <div class="container">

            <div class="featured-header">

                <h2>Sản phẩm nổi bật</h2>

                <div class="brand-tabs">

                    <button
                        v-for="brand in brands"
                        :key="brand"
                        :class="{ active: selectedBrand === brand }"
                        @click="selectedBrand = brand"
                    >
                        {{ brand }}
                    </button>

                </div>

            </div>

            <div class="product-grid">

                <ProductCard
                    v-for="product in filteredProducts"
                    :key="product.id"
                    :product="product"
                />

            </div>

        </div>

    </section>
</template>

<script setup>
import { ref, computed } from "vue";
import ProductCard from "@/components/product/ProductCard.vue";

import iphone16pro from "@/assets/products/iphone16pro.png";
import iphone16 from "@/assets/products/iphone16.png";
import s25 from "@/assets/products/s25ultra.png";
import xiaomi15 from "@/assets/products/xiaomi15.png";

const brands = [
    "Tất cả",
    "Apple",
    "Samsung",
    "Xiaomi"
];

const selectedBrand = ref("Tất cả");

const products = [

    {
        id:1,
        brand:"Apple",
        name:"iPhone 16 Pro Max",
        image:iphone16pro,
        price:"29.990.000₫",
        oldPrice:"34.990.000₫",
        discount:15
    },

    {
        id:2,
        brand:"Apple",
        name:"iPhone 16",
        image:iphone16,
        price:"21.990.000₫",
        oldPrice:"24.990.000₫",
        discount:12
    },

    {
        id:3,
        brand:"Samsung",
        name:"Galaxy S25 Ultra",
        image:s25,
        price:"27.990.000₫",
        oldPrice:"31.990.000₫",
        discount:10
    },

    {
        id:4,
        brand:"Xiaomi",
        name:"Xiaomi 15 Pro",
        image:xiaomi15,
        price:"18.990.000₫",
        oldPrice:"21.990.000₫",
        discount:8
    }

];

const filteredProducts = computed(() => {

    if(selectedBrand.value==="Tất cả"){

        return products;

    }

    return products.filter(item=>item.brand===selectedBrand.value);

});
</script>

<style scoped>

.featured{

padding:70px 0;

}

.featured-header{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:35px;

}

.featured-header h2{

font-size:34px;

font-weight:700;

}

.brand-tabs{

display:flex;

gap:15px;

}

.brand-tabs button{

padding:10px 22px;

border:none;

border-radius:999px;

background:#f2f2f2;

cursor:pointer;

transition:.3s;

font-weight:600;

}

.brand-tabs button.active{

background:#ff3b30;

color:#fff;

}

.brand-tabs button:hover{

background:#ff3b30;

color:white;

}

.product-grid{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:25px;

}

@media(max-width:1200px){

.product-grid{

grid-template-columns:repeat(3,1fr);

}

}

@media(max-width:992px){

.featured-header{

flex-direction:column;

align-items:flex-start;

gap:20px;

}

.brand-tabs{

flex-wrap:wrap;

}

.product-grid{

grid-template-columns:repeat(2,1fr);

}

}

@media(max-width:576px){

.product-grid{

grid-template-columns:1fr;

}

}

</style>