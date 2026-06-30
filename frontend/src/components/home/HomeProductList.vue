<template>
    <section class="home-product">

        <div class="container">

            <!-- Header -->
            <div class="section-header">

                <div>
                    <p class="sub-title">Khám phá</p>
                    <h2>Tất cả sản phẩm</h2>
                </div>

                <RouterLink
                    to="/products"
                    class="view-all"
                >
                    Xem tất cả
                    <i class="fa-solid fa-arrow-right"></i>
                </RouterLink>

            </div>

            <!-- Brand Tabs -->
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

            <!-- Product Grid -->
            <div class="product-grid">

                <ProductCard
                    v-for="product in displayProducts"
                    :key="product.id"
                    :product="product"
                />

            </div>

            <!-- Button -->
            <div class="load-more">

                <RouterLink
                    to="/products"
                    class="btn-more"
                >
                    Xem thêm sản phẩm
                </RouterLink>

            </div>

        </div>

    </section>
</template>

<script setup>
import { ref, computed } from "vue";
import ProductCard from "@/components/product/ProductCard.vue";
import products from "@/data/mock/products";

const brands = [
    "Tất cả",
    "Apple",
    "Samsung",
    "Xiaomi"
];

const selectedBrand = ref("Tất cả");

const displayProducts = computed(() => {

    let data = products;

    if (selectedBrand.value !== "Tất cả") {

        data = products.filter(
            item => item.brand === selectedBrand.value
        );

    }

    return data.slice(0, 8);

});
</script>

<style scoped>

.home-product{
    padding:80px 0;
}

.section-header{
    display:flex;
    justify-content:space-between;
    align-items:end;
    margin-bottom:30px;
}

.sub-title{
    color:#888;
    margin-bottom:8px;
    font-size:15px;
}

.section-header h2{
    font-size:36px;
    font-weight:700;
}

.view-all{
    color:#111;
    text-decoration:none;
    font-weight:600;
    display:flex;
    gap:8px;
    align-items:center;
}

.view-all:hover{
    color:#ff3b30;
}

.brand-tabs{
    display:flex;
    gap:15px;
    flex-wrap:wrap;
    margin-bottom:35px;
}

.brand-tabs button{
    height:44px;
    padding:0 22px;
    border:none;
    border-radius:999px;
    background:#f5f5f7;
    cursor:pointer;
    transition:.3s;
    font-weight:600;
}

.brand-tabs button.active{
    background:#111;
    color:#fff;
}

.brand-tabs button:hover{
    background:#111;
    color:white;
}

.product-grid{
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(260px,1fr));
    gap:24px;
}

.load-more{
    text-align:center;
    margin-top:45px;
}

.btn-more{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    height:50px;
    padding:0 36px;
    background:#111;
    color:white;
    border-radius:999px;
    text-decoration:none;
    font-weight:600;
    transition:.3s;
}

.btn-more:hover{
    background:#ff3b30;
}

@media(max-width:768px){

.section-header{

flex-direction:column;

align-items:flex-start;

gap:15px;

}

.section-header h2{

font-size:30px;

}

}

</style>