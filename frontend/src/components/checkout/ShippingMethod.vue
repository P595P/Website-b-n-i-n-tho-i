<template>

<div class="box">

    <h2>Phương thức giao hàng</h2>

    <label
        class="shipping-item"
        v-for="method in methods"
        :key="method.id"
    >

        <div class="left">

            <input
                type="radio"
                name="shipping"
                :value="method.id"
                v-model="selected"
            >

            <div>

                <h3>{{ method.name }}</h3>

                <p>{{ method.time }}</p>

            </div>

        </div>

        <div class="price">

            {{ method.price === 0 ? "Miễn phí" : formatPrice(method.price) }}

        </div>

    </label>

</div>

</template>

<script setup>

import { ref } from "vue";

const selected = ref(1);

const methods = [

    {
        id:1,
        name:"Giao hàng tiêu chuẩn",
        time:"Nhận hàng sau 2 - 4 ngày",
        price:0
    },

    {
        id:2,
        name:"Giao hàng nhanh",
        time:"Nhận hàng trong ngày",
        price:50000
    },

    {
        id:3,
        name:"Nhận tại cửa hàng",
        time:"Miễn phí",
        price:0
    }

];

const formatPrice=(price)=>{

    return price.toLocaleString("vi-VN")+"₫";

}

</script>

<style scoped>

.box{

background:#fff;

padding:30px;

border-radius:20px;

margin-bottom:25px;

box-shadow:0 5px 20px rgba(0,0,0,.05);

}

.box h2{

font-size:26px;

margin-bottom:25px;

}

.shipping-item{

display:flex;

justify-content:space-between;

align-items:center;

padding:18px;

border:1px solid #e5e5e5;

border-radius:14px;

margin-bottom:15px;

cursor:pointer;

transition:.3s;

}

.shipping-item:hover{

border-color:#ff3b30;

}

.left{

display:flex;

align-items:center;

gap:15px;

}

.left input{

transform:scale(1.2);

}

.left h3{

font-size:18px;

margin-bottom:5px;

}

.left p{

color:#777;

}

.price{

font-weight:700;

color:#ff3b30;

font-size:18px;

}

@media(max-width:768px){

.shipping-item{

flex-direction:column;

align-items:flex-start;

gap:10px;

}

}

</style>