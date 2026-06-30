<template>

<div class="box">

    <h2>Phương thức thanh toán</h2>

    <label
        class="payment-item"
        v-for="method in methods"
        :key="method.id"
    >

        <div class="left">

            <input
                type="radio"
                name="payment"
                :value="method.id"
                v-model="selected"
            >

            <i :class="method.icon"></i>

            <div>

                <h3>{{ method.name }}</h3>

                <p>{{ method.description }}</p>

            </div>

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
name:"Thanh toán khi nhận hàng (COD)",
description:"Thanh toán bằng tiền mặt khi nhận hàng",
icon:"fa-solid fa-money-bill-wave"
},

{
id:2,
name:"Thẻ ATM / Visa / Mastercard",
description:"Thanh toán trực tuyến qua thẻ",
icon:"fa-regular fa-credit-card"
},

{
id:3,
name:"Chuyển khoản ngân hàng",
description:"Thanh toán qua tài khoản ngân hàng",
icon:"fa-solid fa-building-columns"
},

{
id:4,
name:"Ví MoMo",
description:"Thanh toán bằng ví điện tử MoMo",
icon:"fa-solid fa-wallet"
},

{
id:5,
name:"ZaloPay",
description:"Thanh toán bằng ZaloPay",
icon:"fa-solid fa-qrcode"
}

];

</script>

<style scoped>

.box{

background:white;

padding:30px;

border-radius:20px;

box-shadow:0 5px 20px rgba(0,0,0,.05);

}

.box h2{

font-size:26px;

margin-bottom:25px;

}

.payment-item{

display:flex;

align-items:center;

padding:18px;

border:1px solid #e5e5e5;

border-radius:14px;

margin-bottom:15px;

cursor:pointer;

transition:.3s;

}

.payment-item:hover{

border-color:#ff3b30;

}

.left{

display:flex;

align-items:center;

gap:18px;

width:100%;

}

.left input{

transform:scale(1.2);

}

.left i{

font-size:28px;

width:40px;

text-align:center;

color:#ff3b30;

}

.left h3{

font-size:18px;

margin-bottom:6px;

}

.left p{

color:#777;

font-size:14px;

}

</style>