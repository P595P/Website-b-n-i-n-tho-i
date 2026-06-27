<template>

<section class="trust">

    <div class="container">

        <div class="trust-grid">

            <div
                class="trust-item"
                v-for="item in trustList"
                :key="item.id"
            >

                <div class="icon">

                    <i :class="item.icon"></i>

                </div>

                <div>

                    <h3>{{ item.title }}</h3>

                    <p>{{ item.desc }}</p>

                </div>

            </div>

        </div>

    </div>

</section>

</template>

<script setup>

const trustList=[

{
id:1,
icon:"fa-solid fa-truck-fast",
title:"Miễn phí vận chuyển",
desc:"Toàn quốc cho đơn từ 500.000đ"
},

{
id:2,
icon:"fa-solid fa-shield-halved",
title:"Chính hãng 100%",
desc:"Bảo hành theo hãng"
},

{
id:3,
icon:"fa-solid fa-credit-card",
title:"Trả góp 0%",
desc:"Hỗ trợ nhiều ngân hàng"
},

{
id:4,
icon:"fa-solid fa-rotate-left",
title:"Đổi trả 30 ngày",
desc:"Nếu sản phẩm lỗi"
}

]

</script>

<style scoped>

.trust{

padding:70px 0;

}

.trust-grid{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:25px;

}

.trust-item{

background:white;

border-radius:18px;

padding:28px;

display:flex;

align-items:center;

gap:20px;

box-shadow:0 5px 18px rgba(0,0,0,.06);

transition:.3s;

}

.trust-item:hover{

transform:translateY(-6px);

}

.icon{

width:70px;

height:70px;

border-radius:50%;

background:#fff2f2;

display:flex;

justify-content:center;

align-items:center;

font-size:28px;

color:#ff3b30;

}

h3{

margin-bottom:8px;

font-size:18px;

}

p{

font-size:14px;

color:#777;

line-height:1.6;

}

@media(max-width:992px){

.trust-grid{

grid-template-columns:repeat(2,1fr);

}

}

@media(max-width:576px){

.trust-grid{

grid-template-columns:1fr;

}

}

</style>