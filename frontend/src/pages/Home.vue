<script setup>
import Header from "@/components/common/Header.vue";
import Footer from "@/components/common/Footer.vue";

import HeroBanner from "@/components/home/HeroBanner.vue";
import CategorySection from "@/components/home/CategorySection.vue";
import FlashSale from "@/components/home/FlashSale.vue";
import FeaturedProducts from "@/components/home/FeaturedProducts.vue";
import TrustSection from "@/components/home/TrustSection.vue";
import PromotionBanner from "@/components/home/PromotionBanner.vue";

import BrandSection from "@/components/brand/BrandSection.vue";
import HomeProductList from "@/components/home/HomeProductList.vue";
import brands from "@/data/mock/brands";
import promotionBanners from "@/data/mock/promotionBanners";

/*
|--------------------------------------------------------------------------
| Brand Data
|--------------------------------------------------------------------------
| Hiện tại lấy dữ liệu từ file mock.
| Sau này chỉ cần đổi thành API Spring Boot.
|--------------------------------------------------------------------------
*/

const appleBrand = brands.find(
    item => item.name === "Apple"
);
</script>

<template>

    <Header />

    <HeroBanner />

    <CategorySection />

    <FlashSale />

    <FeaturedProducts />

    <TrustSection />

    <PromotionBanner
        :banners="promotionBanners"
    />

    <BrandSection
        :brand="appleBrand"
    />

    <HomeProductList />
    <Footer />

</template>