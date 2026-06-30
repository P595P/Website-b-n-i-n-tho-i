<template>

    <div class="sort-bar">

        <div class="left">

            <span>Sắp xếp theo</span>

            <button
                v-for="item in sorts"
                :key="item"
                :class="{active:selected===item}"
                @click="selected=item"
            >
                {{ item }}
            </button>

        </div>

        <div class="right">

            <button
                class="view-btn active"
            >
                <i class="fa-solid fa-grip"></i>
            </button>

            <button
                class="view-btn"
            >
                <i class="fa-solid fa-list"></i>
            </button>

        </div>

    </div>

</template>

<script setup>

import { ref } from "vue";

const sorts=[
    "Mới nhất",
    "Giá tăng",
    "Giá giảm",
    "Bán chạy"
];

const selected=ref("Mới nhất");

</script>

<style scoped>

.sort-bar{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:30px;

padding-bottom:20px;

border-bottom:1px solid #eee;

}

.left{

display:flex;

align-items:center;

gap:12px;

flex-wrap:wrap;

}

.left span{

font-weight:600;

}

.left button{

height:40px;

padding:0 18px;

border:none;

background:#f5f5f7;

border-radius:999px;

cursor:pointer;

transition:.3s;

}

.left button.active{

background:#111;

color:white;

}

.left button:hover{

background:#111;

color:white;

}

.right{

display:flex;

gap:10px;

}

.view-btn{

width:42px;

height:42px;

border:none;

background:#f5f5f7;

border-radius:10px;

cursor:pointer;

transition:.3s;

}

.view-btn.active{

background:#111;

color:white;

}

@media(max-width:768px){

.sort-bar{

flex-direction:column;

align-items:flex-start;

gap:20px;

}

}

</style>