<template>

    <Header />

    <main class="product-page">

        <div class="container">

            <!-- Breadcrumb -->

            <div class="breadcrumb">

                <RouterLink to="/">
                    Trang chủ
                </RouterLink>

                <span>/</span>

                <span>Điện thoại</span>

            </div>

            <!-- Tiêu đề -->

            <div class="page-header">

                <div>

                    <h1>Điện thoại</h1>

                    <p>120 sản phẩm</p>

                </div>

            </div>

            <!-- Layout -->

            <div class="page-layout">

<aside class="sidebar">

    <FilterSidebar />

</aside>

<section class="content">

    <SortBar />

    <div class="product-grid">

        <ProductCard
            v-for="item in products"
            :key="item.id"
            :product="item"
        />

    </div>

    <Pagination
        :currentPage="1"
        :totalPages="8"
    />

</section>
            </div>

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";
import FilterSidebar from "@/components/product/FilterSidebar.vue";
import SortBar from "@/components/product/SortBar.vue";
import ProductCard from "@/components/product/ProductCard.vue";
import products from "@/data/mock/products";
import Pagination from "@/components/product/Pagination.vue";
</script>

<style scoped>

.product-page{

background:#fafafa;

padding:35px 0 80px;

min-height:100vh;

}

.breadcrumb{

display:flex;

gap:10px;

align-items:center;

margin-bottom:25px;

font-size:15px;

color:#888;

}

.breadcrumb a{

text-decoration:none;

color:#555;

}

.page-header{

margin-bottom:35px;

}

.page-header h1{

font-size:38px;

font-weight:700;

margin-bottom:8px;

}

.page-header p{

color:#777;

}

.page-layout{

display:grid;

grid-template-columns:280px 1fr;

gap:30px;

}

.sidebar{

background:white;

border-radius:18px;

padding:25px;

min-height:600px;

box-shadow:0 8px 24px rgba(0,0,0,.05);

}

.content{

background:white;

border-radius:18px;

padding:25px;

min-height:600px;

box-shadow:0 8px 24px rgba(0,0,0,.05);

}

@media(max-width:992px){

.page-layout{

grid-template-columns:1fr;

}

}
.product-grid{

display:grid;

grid-template-columns:repeat(auto-fill,minmax(260px,1fr));

gap:24px;

margin-top:30px;

}

</style>