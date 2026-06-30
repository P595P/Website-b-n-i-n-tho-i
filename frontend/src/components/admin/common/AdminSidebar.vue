```vue
<template>

<aside class="sidebar">

<div class="logo">

<i class="fa-solid fa-mobile-screen-button"></i>

<span>Phone Store</span>

</div>

<nav class="menu">

<RouterLink
v-for="item in menus"
:key="item.path"
:to="item.path"
class="menu-item"
active-class="active"
>

<i :class="item.icon"></i>

<span>

{{ item.label }}

</span>

</RouterLink>

</nav>

<div class="bottom">

<button @click="logout">

<i class="fa-solid fa-right-from-bracket"></i>

Đăng xuất

</button>

</div>

</aside>

</template>

<script setup>

import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router=useRouter();

const auth=useAuthStore();

const menus=[

{
label:"Dashboard",
icon:"fa-solid fa-gauge",
path:"/admin"
},

{
label:"Sản phẩm",
icon:"fa-solid fa-mobile-screen",
path:"/admin/products"
},

{
label:"Danh mục",
icon:"fa-solid fa-layer-group",
path:"/admin/categories"
},

{
label:"Thương hiệu",
icon:"fa-solid fa-tags",
path:"/admin/brands"
},

{
label:"Banner",
icon:"fa-solid fa-image",
path:"/admin/banners"
},

{
label:"Kho hàng",
icon:"fa-solid fa-boxes-stacked",
path:"/admin/inventory"
},

{
label:"Đơn hàng",
icon:"fa-solid fa-cart-shopping",
path:"/admin/orders"
},

{
label:"Khách hàng",
icon:"fa-solid fa-users",
path:"/admin/users"
},

{
label:"Đánh giá",
icon:"fa-solid fa-star",
path:"/admin/reviews"
},

{
label:"Voucher",
icon:"fa-solid fa-ticket",
path:"/admin/vouchers"
},

{
label:"Thống kê",
icon:"fa-solid fa-chart-column",
path:"/admin/statistics"
},

{
label:"Cài đặt",
icon:"fa-solid fa-gear",
path:"/admin/settings"
}

];

function logout(){

auth.logout();

router.push("/login");

}

</script>

<style scoped>

.sidebar{

width:270px;

background:#111827;

color:white;

display:flex;

flex-direction:column;

min-height:100vh;

}

.logo{

height:72px;

display:flex;

align-items:center;

gap:14px;

padding:0 24px;

font-size:22px;

font-weight:bold;

border-bottom:1px solid rgba(255,255,255,.08);

}

.menu{

flex:1;

padding:18px 14px;

overflow-y:auto;

}

.menu-item{

display:flex;

align-items:center;

gap:14px;

padding:13px 16px;

margin-bottom:6px;

border-radius:10px;

color:#d1d5db;

text-decoration:none;

transition:.2s;

}

.menu-item:hover{

background:#1f2937;

color:white;

}

.active{

background:#2563eb;

color:white;

}

.bottom{

padding:20px;

border-top:1px solid rgba(255,255,255,.08);

}

.bottom button{

width:100%;

height:46px;

border:none;

background:#dc2626;

color:white;

border-radius:10px;

cursor:pointer;

font-weight:600;

}

.bottom button:hover{

background:#b91c1c;

}

</style>
```
