<template>

<div class="summary">

    <h2>Tóm tắt đơn hàng</h2>

    <div class="row">

        <span>Tạm tính</span>

        <span>{{ formatPrice(subtotal) }}</span>

    </div>

    <div class="row">

        <span>Giảm giá</span>

        <span>-{{ formatPrice(discount) }}</span>

    </div>

    <div class="row">

        <span>Phí vận chuyển</span>

        <span>{{ shipping === 0 ? "Miễn phí" : formatPrice(shipping) }}</span>

    </div>

    <hr>

    <div class="row total">

        <span>Tổng cộng</span>

        <span>{{ formatPrice(total) }}</span>

    </div>

    <button class="checkout">

        Tiến hành thanh toán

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

background:white;

padding:30px;

border-radius:20px;

box-shadow:0 5px 20px rgba(0,0,0,.05);

}

.summary h2{

font-size:24px;

margin-bottom:25px;

}

.row{

display:flex;

justify-content:space-between;

margin-bottom:18px;

font-size:17px;

}

.total{

font-size:22px;

font-weight:700;

color:#ff3b30;

margin-top:20px;

}

.checkout{

width:100%;

height:55px;

margin-top:30px;

border:none;

border-radius:12px;

background:#ff3b30;

color:white;

font-size:18px;

font-weight:700;

cursor:pointer;

transition:.3s;

}

.checkout:hover{

opacity:.9;

}

hr{

border:none;

border-top:1px solid #eee;

margin:20px 0;

}

</style>