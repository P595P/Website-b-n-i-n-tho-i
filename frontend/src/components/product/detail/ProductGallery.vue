<template>

    <div class="gallery">

        <!-- Main Image -->

        <div class="main-image">

            <img
                :src="selectedImage"
                alt="Product"
            >

        </div>

        <!-- Thumbnail -->

        <div class="thumbnail-list">

            <img
                v-for="image in images"
                :key="image"
                :src="image"
                :class="{ active: selectedImage === image }"
                @click="selectedImage = image"
            >

        </div>

    </div>

</template>

<script setup>

import { ref } from "vue";

import iphone1 from "@/assets/products/iphone16pro.png";
import iphone2 from "@/assets/products/iphone16.png";

const images = [
    iphone1,
    iphone2,
    iphone1,
    iphone2
];

const selectedImage = ref(images[0]);

</script>

<style scoped>

.gallery{

display:flex;

flex-direction:column;

gap:20px;

}

.main-image{

background:#fff;

border-radius:20px;

padding:30px;

display:flex;

justify-content:center;

align-items:center;

border:1px solid #eee;

}

.main-image img{

width:350px;

height:350px;

object-fit:contain;

transition:.3s;

}

.thumbnail-list{

display:flex;

gap:15px;

}

.thumbnail-list img{

width:80px;

height:80px;

object-fit:contain;

border-radius:12px;

border:2px solid transparent;

padding:8px;

background:white;

cursor:pointer;

transition:.3s;

}

.thumbnail-list img.active{

border-color:#ff3b30;

}

.thumbnail-list img:hover{

border-color:#ff3b30;

}

</style>