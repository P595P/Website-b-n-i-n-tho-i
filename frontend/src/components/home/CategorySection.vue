<template>
    <section class="category-section">

        <div class="container">

            <div class="section-title">
                <h2>Danh mục nổi bật</h2>
            </div>

            <div class="category-grid">

                <div
                    class="category-card"
                    v-for="item in categories"
                    :key="item.id"
                >
                    <img
                        :src="item.icon"
                        :alt="item.name"
                    >

                    <span>{{ item.name }}</span>

                </div>

            </div>

        </div>

    </section>
</template>

<script setup>
import phone from "@/assets/category/phone.png";
import laptop from "@/assets/category/laptop.png";
import watch from "@/assets/category/watch.png";
import headphone from "@/assets/category/headphone.png";
import tablet from "@/assets/category/tablet.png";
import camera from "@/assets/category/camera.png";
import speaker from "@/assets/category/speaker.png";
import accessory from "@/assets/category/accessory.png";

const categories = [
    {
        id: 1,
        name: "Điện thoại",
        icon: phone,
    },
    {
        id: 2,
        name: "Laptop",
        icon: laptop,
    },
    {
        id: 3,
        name: "Tablet",
        icon: tablet,
    },
    {
        id: 4,
        name: "Đồng hồ",
        icon: watch,
    },
    {
        id: 5,
        name: "Tai nghe",
        icon: headphone,
    },
    {
        id: 6,
        name: "Camera",
        icon: camera,
    },
    {
        id: 7,
        name: "Loa",
        icon: speaker,
    },
    {
        id: 8,
        name: "Phụ kiện",
        icon: accessory,
    },
];
</script>

<style scoped>
.category-section {
    padding: 50px 0;
}

.section-title {
    margin-bottom: 30px;
}

.section-title h2 {
    font-size: 32px;
    font-weight: 700;
}

.category-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
}

.category-card {
    background: #fff;
    border-radius: 20px;
    padding: 30px 20px;
    text-align: center;
    cursor: pointer;
    transition: .3s;
    box-shadow: 0 4px 18px rgba(0,0,0,.06);
}

.category-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 35px rgba(0,0,0,.12);
}

.category-card img {
    width: 70px;
    height: 70px;
    object-fit: contain;
    margin-bottom: 15px;
}

.category-card span {
    display: block;
    font-size: 17px;
    font-weight: 600;
}

@media(max-width:992px){

.category-grid{

grid-template-columns:repeat(2,1fr);

}

}

@media(max-width:576px){

.category-grid{

grid-template-columns:repeat(1,1fr);

}

}
</style>