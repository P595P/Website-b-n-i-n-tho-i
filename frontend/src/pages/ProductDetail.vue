<template>

    <Header />

    <main class="product-detail-page">

        <div class="container">

            <!-- Breadcrumb -->

            <div class="breadcrumb">

                <RouterLink to="/">
                    Trang chủ
                </RouterLink>

                <span>/</span>

                <RouterLink to="/products">
                    Điện thoại
                </RouterLink>

                <span>/</span>

                <span>iPhone 16 Pro Max</span>

            </div>

            <!-- Product -->

            <div class="product-layout">

                <!-- Gallery -->

<section class="gallery">

    <ProductGallery />

</section>

                <!-- Information -->

                <section class="information">

                <ProductInfo />

                 </section>

            </div>

            <!-- Promotion -->

            <ProductPromotion />

            <!-- Specification -->

          <ProductSpecification />

            <!-- Description -->

           <ProductDescription />

            <!-- Related Products -->

            <RelatedProducts />

        </div>

    </main>

    <Footer />

</template>

<script setup>

import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";
import ProductGallery from "@/components/product/detail/ProductGallery.vue";
import ProductInfo from "@/components/product/detail/ProductInfo.vue";
import ProductPromotion from "@/components/product/detail/ProductPromotion.vue";
import ProductSpecification from "@/components/product/detail/ProductSpecification.vue";
import ProductDescription from "@/components/product/detail/ProductDescription.vue";
import RelatedProducts from "@/components/product/detail/RelatedProducts.vue";
</script>

<style scoped>

.product-detail-page{

    background:#f8f9fb;
    padding:35px 0 80px;
    min-height:100vh;

}

.breadcrumb{

    display:flex;
    align-items:center;
    gap:10px;
    margin-bottom:30px;
    font-size:15px;
    color:#888;

}

.breadcrumb a{

    color:#555;
    text-decoration:none;

}

.breadcrumb a:hover{

    color:#ff3b30;

}

.product-layout{

    display:grid;
    grid-template-columns:520px 1fr;
    gap:35px;
    margin-bottom:40px;

}

.gallery,
.information{

    background:#fff;
    border-radius:20px;
    padding:30px;
    box-shadow:0 5px 20px rgba(0,0,0,.06);
    min-height:500px;

}

.section-box{

    background:#fff;
    border-radius:20px;
    padding:30px;
    margin-bottom:30px;
    box-shadow:0 5px 20px rgba(0,0,0,.06);
    min-height:220px;

}

.section-box h2,
.gallery h2,
.information h2{

    font-size:26px;
    font-weight:700;

}

@media(max-width:992px){

.product-layout{

grid-template-columns:1fr;

}

}

</style>