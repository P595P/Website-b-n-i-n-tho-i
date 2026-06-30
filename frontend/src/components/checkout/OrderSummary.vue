<template>

<div class="summary">

    <h2>Đơn hàng của bạn</h2>

    <div
        class="item"
        v-for="item in cart"
        :key="item.id"
    >

        <img
            :src="item.image"
            :alt="item.name"
        >

        <div class="info">

            <h4>{{ item.name }}</h4>

            <p>x{{ item.quantity }}</p>

        </div>

        <div class="price">

            {{ formatPrice(item.price * item.quantity) }}

        </div>

    </div>

    <hr>

    <div class="row">

        <span>Tạm tính</span>

        <span>{{ formatPrice(subtotal) }}</span>

    </div>

    <div class="row">

        <span>Giảm giá</span>

        <span>-{{ formatPrice(discount) }}</span>

    </div>

    <div class="row">

        <span>Vận chuyển</span>

        <span>{{ shipping === 0 ? "Miễn phí" : formatPrice(shipping) }}</span>

    </div>

    <hr>

    <div class="row total">

        <span>Tổng thanh toán</span>

        <span>{{ formatPrice(total) }}</span>

    </div>

    <button class="order-btn">

        Đặt hàng

    </button>

</div>

</template>

<script setup>

import cart from "@/data/mock/cart";

const subtotal = cart.reduce((sum,item)=>{

    return sum + item.price * item.quantity;

},0);

const discount = 1000000;

const shipping = 0;

const total = subtotal - discount + shipping;

const formatPrice=(price)=>{

    return price.toLocaleString("vi-VN")+"₫";

}

</script>

<style scoped>

.summary{

background:#fff;

padding:30px;

border-radius:20px;

box-shadow:0 5px 20px rgba(0,0,0,.05);

position:sticky;

top:100px;

}

.summary h2{

font-size:26px;

margin-bottom:25px;

}

.item{

display:flex;

align-items:center;

gap:15px;

margin-bottom:20px;

}

.item img{

width:70px;

height:70px;

object-fit:contain;

}

.info{

flex:1;

}

.info h4{

font-size:16px;

margin-bottom:5px;

}

.info p{

color:#888;

}

.price{

font-weight:700;

color:#ff3b30;

}

.row{

display:flex;

justify-content:space-between;

margin:16px 0;

}

.total{

font-size:22px;

font-weight:700;

color:#ff3b30;

}

.order-btn{

margin-top:30px;

width:100%;

height:55px;

border:none;

border-radius:12px;

background:#ff3b30;

color:#fff;

font-size:18px;

font-weight:700;

cursor:pointer;

transition:.3s;

}

.order-btn:hover{

opacity:.9;

}

hr{

border:none;

border-top:1px solid #eee;

margin:20px 0;

}

</style>