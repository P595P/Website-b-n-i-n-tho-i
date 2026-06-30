<template>

    <section class="promotion">

        <div class="promotion-header">

            <i class="fa-solid fa-gift"></i>

            <h2>Ưu đãi khi mua sản phẩm</h2>

        </div>

        <div class="promotion-list">

            <div
                class="promotion-item"
                v-for="item in promotions"
                :key="item.id"
            >

                <div class="icon">

                    <i :class="item.icon"></i>

                </div>

                <div class="content">

                    <h3>{{ item.title }}</h3>

                    <p>{{ item.description }}</p>

                </div>

            </div>

        </div>

    </section>

</template>

<script setup>

const promotions = [

    {
        id:1,
        icon:"fa-solid fa-credit-card",
        title:"Trả góp 0%",
        description:"Hỗ trợ trả góp qua thẻ tín dụng với lãi suất 0%."
    },

    {
        id:2,
        icon:"fa-solid fa-truck-fast",
        title:"Miễn phí giao hàng",
        description:"Miễn phí giao hàng toàn quốc cho đơn từ 500.000đ."
    },

    {
        id:3,
        icon:"fa-solid fa-shield-halved",
        title:"Bảo hành chính hãng",
        description:"Bảo hành chính hãng 12 tháng trên toàn quốc."
    },

    {
        id:4,
        icon:"fa-solid fa-arrow-rotate-left",
        title:"Đổi trả 30 ngày",
        description:"Hỗ trợ đổi trả nhanh nếu phát sinh lỗi từ nhà sản xuất."
    }

];

</script>

<style scoped>

.promotion{

background:white;

padding:35px;

border-radius:20px;

box-shadow:0 5px 20px rgba(0,0,0,.06);

}

.promotion-header{

display:flex;

align-items:center;

gap:12px;

margin-bottom:30px;

}

.promotion-header i{

font-size:28px;

color:#ff3b30;

}

.promotion-header h2{

font-size:28px;

font-weight:700;

}

.promotion-list{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:20px;

}

.promotion-item{

display:flex;

gap:18px;

padding:22px;

border:1px solid #eee;

border-radius:16px;

transition:.3s;

}

.promotion-item:hover{

transform:translateY(-4px);

box-shadow:0 8px 20px rgba(0,0,0,.08);

}

.icon{

width:56px;

height:56px;

border-radius:50%;

background:#fff5f5;

display:flex;

justify-content:center;

align-items:center;

flex-shrink:0;

}

.icon i{

font-size:22px;

color:#ff3b30;

}

.content h3{

font-size:18px;

margin-bottom:8px;

}

.content p{

color:#666;

line-height:1.6;

}

@media(max-width:768px){

.promotion-list{

grid-template-columns:1fr;

}

}

</style>