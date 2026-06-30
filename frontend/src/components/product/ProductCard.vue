<template>

    <div class="product-card">

        <!-- Discount -->

        <div
            class="discount"
            v-if="product.discount"
        >
            -{{ product.discount }}%
        </div>

        <!-- Favorite -->

        <button class="favorite">

            <i class="fa-regular fa-heart"></i>

        </button>

        <!-- Image -->

        <RouterLink
            :to="`/product/${product.id}`"
            class="image"
        >

            <img
                :src="product.image"
                :alt="product.name"
            >

        </RouterLink>

        <!-- Name -->

        <RouterLink
            :to="`/product/${product.id}`"
            class="name"
        >

            {{ product.name }}

        </RouterLink>

        <!-- Rating -->

        <div class="rating">

            ⭐ {{ product.rating || 4.9 }}

            <span>

                ({{ product.sold || 0 }})

            </span>

        </div>

        <!-- Price -->

        <div class="price">

            {{ product.price }}

        </div>

        <div
            class="old-price"
            v-if="product.oldPrice"
        >

            {{ product.oldPrice }}

        </div>

        <!-- Tags -->

        <div class="tags">

            <span v-if="product.installment">

                Trả góp 0%

            </span>

            <span v-if="product.genuine">

                Chính hãng

            </span>

        </div>

        <!-- Actions -->

        <div class="actions">

            <button class="buy">

                Mua ngay

            </button>

            <button class="detail">

                Chi tiết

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

position:relative;

background:white;

border-radius:20px;

padding:20px;

transition:.35s;

box-shadow:0 5px 20px rgba(0,0,0,.06);

display:flex;

flex-direction:column;

height:100%;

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

border-radius:999px;

font-size:13px;

font-weight:600;

}

.favorite{

position:absolute;

right:18px;

top:18px;

width:38px;

height:38px;

border:none;

background:#f5f5f7;

border-radius:50%;

cursor:pointer;

transition:.3s;

}

.favorite:hover{

background:#ff3b30;

color:white;

}

.image{

display:flex;

justify-content:center;

align-items:center;

margin-top:35px;

margin-bottom:25px;

}

.image img{

width:180px;

height:180px;

object-fit:contain;

transition:.35s;

}

.product-card:hover img{

transform:scale(1.08);

}

.name{

font-size:18px;

font-weight:600;

line-height:1.5;

text-decoration:none;

color:#111;

min-height:54px;

}

.rating{

margin:14px 0;

color:#ff9800;

font-size:15px;

}

.rating span{

color:#777;

}

.price{

font-size:25px;

font-weight:700;

color:#ff3b30;

margin-bottom:6px;

}

.old-price{

color:#999;

text-decoration:line-through;

margin-bottom:18px;

}

.tags{

display:flex;

flex-wrap:wrap;

gap:10px;

margin-bottom:20px;

}

.tags span{

background:#f5f5f7;

padding:7px 14px;

border-radius:999px;

font-size:13px;

}

.actions{

display:flex;

gap:12px;

margin-top:auto;

}

.buy{

flex:1;

height:46px;

border:none;

background:#111;

color:white;

border-radius:12px;

cursor:pointer;

font-weight:600;

transition:.3s;

}

.buy:hover{

background:#ff3b30;

}

.detail{

width:110px;

border:1px solid #ddd;

background:white;

border-radius:12px;

cursor:pointer;

transition:.3s;

}

.detail:hover{

border-color:#111;

}

</style>