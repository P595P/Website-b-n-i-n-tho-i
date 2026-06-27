<template>

<section class="promotion">

    <div class="container">

        <div
            class="promotion-banner"
            v-for="banner in banners"
            :key="banner.id"
        >

            <img
                :src="banner.image"
                :alt="banner.title"
            >

        </div>

    </div>

</section>

</template>

<script setup>

defineProps({

    banners:{

        type:Array,

        default:()=>[]

    }

})

</script>

<style scoped>

.promotion{

padding:70px 0;

}

.promotion-banner{

border-radius:22px;

overflow:hidden;

box-shadow:0 10px 30px rgba(0,0,0,.08);

cursor:pointer;

transition:.35s;

}

.promotion-banner:hover{

transform:translateY(-5px);

}

.promotion-banner img{

width:100%;

display:block;

}

@media(max-width:768px){

.promotion{

padding:40px 0;

}

}

</style>