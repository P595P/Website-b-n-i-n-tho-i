<template>

    <section class="description">

        <div class="description-header">

            <i class="fa-solid fa-file-lines"></i>

            <h2>Mô tả sản phẩm</h2>

        </div>

        <div
            class="description-item"
            v-for="item in descriptions"
            :key="item.title"
        >

            <div class="text">

                <h3>{{ item.title }}</h3>

                <p>{{ item.content }}</p>

            </div>

            <div class="image">

                <div class="placeholder">

                    Hình minh họa

                </div>

            </div>

        </div>

    </section>

</template>

<script setup>

const descriptions = [

    {
        title:"📷 Camera chuyên nghiệp",
        content:"Hệ thống camera mới mang đến khả năng chụp ảnh sắc nét, quay video chất lượng cao và hỗ trợ AI giúp tối ưu hình ảnh trong mọi điều kiện ánh sáng."
    },

    {
        title:"⚡ Hiệu năng mạnh mẽ",
        content:"Chip Apple A18 Pro cho hiệu năng vượt trội, xử lý nhanh các tác vụ nặng, chơi game mượt mà và tiết kiệm điện năng."
    },

    {
        title:"🔋 Pin sử dụng cả ngày",
        content:"Dung lượng pin lớn kết hợp khả năng tối ưu của iOS giúp thiết bị hoạt động liên tục nhiều giờ mà không cần sạc."
    },

    {
        title:"🖥️ Màn hình Super Retina XDR",
        content:"Màn hình OLED hiển thị màu sắc sống động, độ sáng cao và hỗ trợ ProMotion 120Hz cho trải nghiệm mượt mà."
    }

];

</script>

<style scoped>

.description{

background:white;

padding:35px;

border-radius:20px;

box-shadow:0 5px 20px rgba(0,0,0,.06);

}

.description-header{

display:flex;

align-items:center;

gap:12px;

margin-bottom:35px;

}

.description-header i{

font-size:26px;

color:#ff3b30;

}

.description-header h2{

font-size:30px;

font-weight:700;

}

.description-item{

display:grid;

grid-template-columns:1fr 350px;

gap:35px;

align-items:center;

padding:35px 0;

border-bottom:1px solid #eee;

}

.description-item:last-child{

border:none;

}

.text h3{

font-size:24px;

margin-bottom:18px;

}

.text p{

line-height:1.8;

color:#666;

font-size:16px;

}

.placeholder{

height:250px;

background:#f5f5f7;

border-radius:18px;

display:flex;

justify-content:center;

align-items:center;

font-size:18px;

color:#999;

border:2px dashed #ddd;

}

@media(max-width:992px){

.description-item{

grid-template-columns:1fr;

}

}

</style>