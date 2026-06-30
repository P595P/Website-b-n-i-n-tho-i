<template>

    <div class="product-info">

        <!-- Tên -->

        <h1 class="title">

            iPhone 16 Pro Max 256GB

        </h1>

        <!-- Rating -->

        <div class="rating">

            ⭐ 4.9

            <span>(350 đánh giá)</span>

            <span class="sold">

                • Đã bán 2.1k

            </span>

        </div>

        <!-- Giá -->

        <div class="price-box">

            <div class="price">

                29.990.000₫

            </div>

            <div class="old-price">

                34.990.000₫

            </div>

            <div class="discount">

                -15%

            </div>

        </div>

        <!-- Màu -->

        <div class="option">

            <h3>Màu sắc</h3>

            <div class="option-list">

                <button
                    v-for="color in colors"
                    :key="color"
                    :class="{active:selectedColor===color}"
                    @click="selectedColor=color"
                >
                    {{ color }}
                </button>

            </div>

        </div>

        <!-- Bộ nhớ -->

        <div class="option">

            <h3>Dung lượng</h3>

            <div class="option-list">

                <button
                    v-for="memory in memories"
                    :key="memory"
                    :class="{active:selectedMemory===memory}"
                    @click="selectedMemory=memory"
                >
                    {{ memory }}
                </button>

            </div>

        </div>

        <!-- Trạng thái -->

        <div class="stock">

            <i class="fa-solid fa-circle-check"></i>

            Còn hàng

        </div>

        <!-- Button -->

        <div class="action">

            <button class="buy">

                MUA NGAY

            </button>

            <button class="cart">

                <i class="fa-solid fa-cart-shopping"></i>

                Thêm giỏ hàng

            </button>

        </div>

        <!-- Chính sách -->

        <div class="policy">

            <div>

                <i class="fa-solid fa-truck-fast"></i>

                Giao nhanh toàn quốc

            </div>

            <div>

                <i class="fa-solid fa-shield"></i>

                Chính hãng 100%

            </div>

            <div>

                <i class="fa-solid fa-arrow-rotate-left"></i>

                Đổi trả 30 ngày

            </div>

        </div>

    </div>

</template>

<script setup>

import { ref } from "vue";

const colors = [

    "Titan Đen",

    "Titan Trắng",

    "Titan Xanh",

    "Titan Tự nhiên"

];

const memories = [

    "128GB",

    "256GB",

    "512GB",

    "1TB"

];

const selectedColor = ref(colors[0]);

const selectedMemory = ref(memories[1]);

</script>

<style scoped>

.product-info{

display:flex;

flex-direction:column;

gap:22px;

}

.title{

font-size:34px;

font-weight:700;

line-height:1.4;

}

.rating{

display:flex;

gap:12px;

align-items:center;

color:#ff9800;

font-size:16px;

flex-wrap:wrap;

}

.rating span{

color:#666;

}

.price-box{

display:flex;

align-items:center;

gap:15px;

flex-wrap:wrap;

}

.price{

font-size:38px;

font-weight:700;

color:#ff3b30;

}

.old-price{

text-decoration:line-through;

color:#999;

font-size:22px;

}

.discount{

background:#ff3b30;

color:white;

padding:6px 14px;

border-radius:999px;

font-weight:600;

}

.option{

display:flex;

flex-direction:column;

gap:15px;

}

.option h3{

font-size:18px;

}

.option-list{

display:flex;

gap:12px;

flex-wrap:wrap;

}

.option-list button{

padding:12px 20px;

border:2px solid #ddd;

background:white;

border-radius:12px;

cursor:pointer;

transition:.3s;

font-weight:600;

}

.option-list button.active{

border-color:#ff3b30;

color:#ff3b30;

}

.stock{

color:#27ae60;

font-size:17px;

font-weight:600;

}

.action{

display:flex;

gap:15px;

margin-top:10px;

}

.buy{

flex:1;

height:58px;

border:none;

background:#ff3b30;

color:white;

border-radius:14px;

font-size:18px;

font-weight:700;

cursor:pointer;

}

.buy:hover{

opacity:.9;

}

.cart{

width:220px;

border:2px solid #ff3b30;

background:white;

color:#ff3b30;

border-radius:14px;

font-size:17px;

font-weight:600;

cursor:pointer;

}

.policy{

margin-top:20px;

display:flex;

flex-direction:column;

gap:15px;

padding:20px;

background:#f8f8f8;

border-radius:16px;

}

.policy div{

display:flex;

align-items:center;

gap:12px;

}

@media(max-width:768px){

.action{

flex-direction:column;

}

.cart{

width:100%;

height:58px;

}

.title{

font-size:28px;

}

.price{

font-size:30px;

}

}

</style>