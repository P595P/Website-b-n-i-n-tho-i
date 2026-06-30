<template>

    <section class="related">

        <div class="section-header">

            <h2>Sản phẩm liên quan</h2>

            <button>Xem tất cả</button>

        </div>

        <div class="product-grid">

            <ProductCard
                v-for="product in relatedProducts"
                :key="product.id"
                :product="product"
            />

        </div>

    </section>

</template>

<script setup>

import ProductCard from "@/components/product/ProductCard.vue";

import products from "@/data/mock/products";

const relatedProducts = products.slice(0, 4);

</script>

<style scoped>

.related{

margin-top:60px;

background:#fff;

padding:35px;

border-radius:20px;

box-shadow:0 5px 20px rgba(0,0,0,.06);

}

.section-header{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:30px;

}

.section-header h2{

font-size:30px;

font-weight:700;

}

.section-header button{

padding:10px 22px;

border:none;

background:#ff3b30;

color:white;

border-radius:999px;

cursor:pointer;

font-weight:600;

transition:.3s;

}

.section-header button:hover{

opacity:.9;

}

.product-grid{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:24px;

}

@media(max-width:1200px){

.product-grid{

grid-template-columns:repeat(3,1fr);

}

}

@media(max-width:992px){

.product-grid{

grid-template-columns:repeat(2,1fr);

}

}

@media(max-width:576px){

.section-header{

flex-direction:column;

align-items:flex-start;

gap:15px;

}

.product-grid{

grid-template-columns:1fr;

}

}

</style>