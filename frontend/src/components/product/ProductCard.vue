<template>

<div class="product-card">

    <!-- Badge -->

    <div class="discount">
        -{{ product.discount }}%
    </div>

    <button class="favorite">
        <i class="fa-regular fa-heart"></i>
    </button>

    <!-- Image -->

    <div class="image">

        <img
            :src="product.image"
            :alt="product.name"
        >

    </div>

    <!-- Tag -->

    <div class="tags">

        <span
            v-if="product.installment"
        >
            Trả góp 0%
        </span>

        <span
            v-if="product.genuine"
        >
            Chính hãng
        </span>

    </div>

    <!-- Name -->

    <h3>
        {{ product.name }}
    </h3>

    <!-- Rating -->

    <div class="rating">

        <i class="fa-solid fa-star"></i>

        {{ product.rating }}

        <span>

            ({{ product.sold }})

        </span>

    </div>

    <!-- Price -->

    <div class="price">

        {{ product.price }}

    </div>

    <div class="old-price">

        {{ product.oldPrice }}

    </div>

    <!-- Action -->

    <div class="action">

        <button class="buy">

            Mua ngay

        </button>

        <button class="cart">

            <i class="fa-solid fa-cart-shopping"></i>

        </button>

    </div>

</div>

</template>

<script setup>

defineProps({

product:Object

})

</script>

<style scoped>

.product-card{

background:#fff;

border-radius:22px;

padding:20px;

position:relative;

box-shadow:0 8px 20px rgba(0,0,0,.06);

transition:.35s;

overflow:hidden;

}

.product-card:hover{

transform:translateY(-8px);

box-shadow:0 20px 40px rgba(0,0,0,.12);

}

.discount{

position:absolute;

top:18px;

left:18px;

background:#ff3b30;

color:white;

padding:6px 12px;

border-radius:30px;

font-size:13px;

font-weight:700;

}

.favorite{

position:absolute;

right:18px;

top:18px;

width:42px;

height:42px;

border-radius:50%;

border:none;

background:#f5f5f7;

cursor:pointer;

transition:.3s;

}

.favorite:hover{

background:#ff3b30;

color:white;

}

.image{

height:220px;

display:flex;

justify-content:center;

align-items:center;

margin-top:25px;

}

.image img{

max-width:90%;

max-height:200px;

object-fit:contain;

transition:.35s;

}

.product-card:hover img{

transform:scale(1.08);

}

.tags{

display:flex;

gap:10px;

margin:15px 0;

flex-wrap:wrap;

}

.tags span{

padding:6px 12px;

background:#f5f5f7;

border-radius:30px;

font-size:12px;

font-weight:600;

}

h3{

font-size:18px;

line-height:1.5;

height:55px;

overflow:hidden;

margin-bottom:15px;

}

.rating{

display:flex;

align-items:center;

gap:6px;

color:#f5a623;

margin-bottom:15px;

font-size:14px;

}

.rating span{

color:#777;

}

.price{

font-size:26px;

font-weight:700;

color:#ff3b30;

}

.old-price{

margin-top:6px;

text-decoration:line-through;

color:#999;

font-size:15px;

margin-bottom:22px;

}

.action{

display:flex;

gap:12px;

}

.buy{

flex:1;

height:48px;

border:none;

border-radius:12px;

background:#111;

color:white;

font-weight:700;

cursor:pointer;

transition:.3s;

}

.buy:hover{

background:#ff3b30;

}

.cart{

width:48px;

border:none;

border-radius:12px;

background:#f5f5f7;

cursor:pointer;

transition:.3s;

}

.cart:hover{

background:#111;

color:white;

}

</style>