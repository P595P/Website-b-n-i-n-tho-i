<template>

<div class="coupon">

    <h2>Mã giảm giá</h2>

    <div class="coupon-input">

        <input
            type="text"
            placeholder="Nhập mã giảm giá"
        >

        <button>

            Áp dụng

        </button>

    </div>

</div>

</template>

<style scoped>

.coupon{

background:white;

padding:30px;

border-radius:20px;

margin-bottom:25px;

box-shadow:0 5px 20px rgba(0,0,0,.05);

}

.coupon h2{

font-size:22px;

margin-bottom:20px;

}

.coupon-input{

display:flex;

gap:10px;

}

input{

flex:1;

height:48px;

border:1px solid #ddd;

border-radius:10px;

padding:0 15px;

outline:none;

}

button{

padding:0 20px;

border:none;

background:#ff3b30;

color:white;

border-radius:10px;

cursor:pointer;

font-weight:600;

}

</style>