<template>
    <section class="hero">

        <div class="container">

            <!-- Banner Slider -->

            <div class="hero-top">

                <Swiper
                    :modules="[Navigation, Pagination, Autoplay]"
                    :navigation="true"
                    :pagination="{ clickable: true }"
                    :autoplay="{ delay: 3500 }"
                    :loop="true"
                    class="hero-swiper"
                >

                    <SwiperSlide
                        v-for="item in banners"
                        :key="item.id"
                    >

                        <img
                            :src="item.image"
                            :alt="item.title"
                        >

                    </SwiperSlide>

                </Swiper>

            </div>

            <!-- Banner nhỏ -->

            <div class="small-banner">

                <div
                    class="small-item"
                    v-for="(item,index) in smallBanners"
                    :key="index"
                >

                    <img
                        :src="item"
                        :alt="'Banner ' + index"
                    >

                </div>

            </div>

        </div>

    </section>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Banner lớn

import banner1 from "@/assets/banner/banner1.png";
import banner2 from "@/assets/banner/banner2.png";
import banner3 from "@/assets/banner/banner3.png";

// Banner nhỏ

import small1 from "@/assets/banner/small1.png";
import small2 from "@/assets/banner/small2.png";
import small3 from "@/assets/banner/small3.png";
import small4 from "@/assets/banner/small4.png";

const banners = [

    {
        id:1,
        title:"Banner 1",
        image:banner1
    },

    {
        id:2,
        title:"Banner 2",
        image:banner2
    },

    {
        id:3,
        title:"Banner 3",
        image:banner3
    }

];

const smallBanners=[

small1,

small2,

small3,

small4

];
</script>

<style scoped>

.hero{

margin-top:24px;

}

/* Banner lớn */

.hero-top{

margin-bottom:20px;

}

.hero-swiper{

height:420px;

border-radius:20px;

overflow:hidden;

background:#f5f5f7;

box-shadow:0 8px 25px rgba(0,0,0,.08);

}

.hero-swiper img{

width:100%;

height:100%;

object-fit:cover;

display:block;

transition:.4s;

}

.hero-swiper img:hover{

transform:scale(1.03);

}

/* Banner nhỏ */

.small-banner{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:20px;

}

.small-item{

height:160px;

border-radius:18px;

overflow:hidden;

background:#f5f5f7;

box-shadow:0 5px 15px rgba(0,0,0,.05);

cursor:pointer;

}

.small-item img{

width:100%;

height:100%;

object-fit:cover;

transition:.35s;

display:block;

}

.small-item:hover img{

transform:scale(1.05);

}

/* Swiper */

:deep(.swiper-button-next),
:deep(.swiper-button-prev){

width:42px;

height:42px;

background:rgba(255,255,255,.85);

border-radius:50%;

color:#222;

}

:deep(.swiper-button-next::after),
:deep(.swiper-button-prev::after){

font-size:18px;

font-weight:bold;

}

:deep(.swiper-pagination-bullet){

background:#ffffff;

opacity:.7;

}

:deep(.swiper-pagination-bullet-active){

background:#ff3b30;

opacity:1;

}

/* Responsive */

@media(max-width:992px){

.hero-swiper{

height:320px;

}

.small-banner{

grid-template-columns:repeat(2,1fr);

}

.small-item{

height:140px;

}

}

@media(max-width:576px){

.hero{

margin-top:15px;

}

.hero-swiper{

height:220px;

border-radius:14px;

}

.small-banner{

grid-template-columns:1fr;

gap:15px;

}

.small-item{

height:120px;

border-radius:14px;

}

}

</style>