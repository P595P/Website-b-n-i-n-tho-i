<template>

<div class="cart-item">

    <img
        :src="item.image"
        class="product-image"
    >

    <div class="product-info">

        <h3>{{ item.name }}</h3>

        <p>{{ item.color }} | {{ item.memory }}</p>

    </div>

    <div class="quantity">

        <button>-</button>

        <span>{{ item.quantity }}</span>

        <button>+</button>

    </div>

    <div class="price">

        {{ formatPrice(item.price) }}

    </div>

    <button class="delete">

        <i class="fa-solid fa-trash"></i>

    </button>

</div>

</template>

<script setup>

defineProps({

    item:Object

})

const formatPrice=(price)=>{

    return price.toLocaleString("vi-VN")+"₫"

}

</script>

<style scoped>

.cart-item{

display:grid;

grid-template-columns:100px 1fr 150px 170px 60px;

gap:20px;

align-items:center;

padding:25px 0;

border-bottom:1px solid #eee;

}

.product-image{

width:90px;

height:90px;

object-fit:contain;

}

.product-info h3{

font-size:18px;

margin-bottom:8px;

}

.product-info p{

color:#777;

}

.quantity{

display:flex;

justify-content:center;

align-items:center;

gap:12px;

}

.quantity button{

width:35px;

height:35px;

border:none;

background:#f3f3f3;

border-radius:8px;

cursor:pointer;

font-size:18px;

}

.price{

font-size:20px;

font-weight:700;

color:#ff3b30;

}

.delete{

border:none;

background:none;

font-size:20px;

cursor:pointer;

color:#999;

}

.delete:hover{

color:#ff3b30;

}

@media(max-width:992px){

.cart-item{

grid-template-columns:1fr;

text-align:center;

}

.product-image{

margin:auto;

}

}

</style>