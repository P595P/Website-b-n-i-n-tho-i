<template>
    <section class="brand-section">

        <div class="container">

            <!-- Banner thương hiệu -->
            <div class="brand-banner">
                <img
                    :src="banner"
                    :alt="title"
                >
            </div>

            <!-- Header -->
            <div class="brand-header">

                <div>
                    <p class="brand-subtitle">
                        Thương hiệu nổi bật
                    </p>

                    <h2>
                        {{ title }}
                    </h2>
                </div>

                <button class="view-all">
                    Xem tất cả
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

            </div>

            <!-- Category -->
            <div class="brand-category">

                <button
                    v-for="item in categories"
                    :key="item"
                    class="category-btn"
                >
                    {{ item }}
                </button>

            </div>

            <!-- Product Grid -->
            <div class="product-grid">

                <ProductCard
                    v-for="product in products"
                    :key="product.id"
                    :product="product"
                />

            </div>

        </div>

    </section>
</template>

<script setup>

import ProductCard from "@/components/product/ProductCard.vue";

defineProps({

    title: {
        type: String,
        default: ""
    },

    banner: {
        type: String,
        default: ""
    },

    categories: {
        type: Array,
        default: () => []
    },

    products: {
        type: Array,
        default: () => []
    }

})

</script>

<style scoped>

.brand-section{
    padding:70px 0;
}

/* ================= Banner ================= */

.brand-banner{
    height:230px;
    border-radius:24px;
    overflow:hidden;
    background:#f5f5f7;
    box-shadow:0 12px 30px rgba(0,0,0,.08);
}

.brand-banner img{
    width:100%;
    height:100%;
    object-fit:cover;
    transition:.4s;
}

.brand-banner:hover img{
    transform:scale(1.04);
}

/* ================= Header ================= */

.brand-header{
    display:flex;
    justify-content:space-between;
    align-items:flex-end;
    margin:40px 0 30px;
}

.brand-subtitle{
    font-size:15px;
    color:#888;
    margin-bottom:8px;
}

.brand-header h2{
    font-size:34px;
    font-weight:700;
    color:#111;
}

.view-all{
    border:none;
    background:none;
    display:flex;
    align-items:center;
    gap:8px;
    cursor:pointer;
    font-size:16px;
    font-weight:600;
    transition:.3s;
}

.view-all:hover{
    color:#ff3b30;
}

/* ================= Category ================= */

.brand-category{
    display:flex;
    flex-wrap:wrap;
    gap:14px;
    margin-bottom:35px;
}

.category-btn{
    height:44px;
    padding:0 22px;
    border-radius:999px;
    border:1px solid #e6e6e6;
    background:#fff;
    cursor:pointer;
    font-size:15px;
    font-weight:600;
    transition:.3s;
}

.category-btn:hover{
    background:#111;
    color:#fff;
    border-color:#111;
}

/* ================= Product Grid ================= */

.product-grid{
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(260px,1fr));
    gap:24px;
}

/* ================= Responsive ================= */

@media (max-width:992px){

    .brand-header{
        flex-direction:column;
        align-items:flex-start;
        gap:16px;
    }

}

@media (max-width:768px){

    .brand-banner{
        height:180px;
    }

    .brand-header h2{
        font-size:28px;
    }

}

@media (max-width:576px){

    .brand-banner{
        height:150px;
    }

    .brand-category{
        gap:10px;
    }

    .category-btn{
        padding:0 16px;
        height:40px;
        font-size:14px;
    }

    .product-grid{
        grid-template-columns:1fr;
    }

}

</style>