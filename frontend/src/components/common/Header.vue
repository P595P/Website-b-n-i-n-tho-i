<template>
<header
    class="header"
    :class="{ sticky: isSticky }"
>

    <div class="container header-container">

        <!-- Logo -->
        <div class="logo">
            <img :src="logo" alt="">
        </div>

        <!-- Danh mục -->
        <div
            class="category"
            @mouseenter="showCategoryMenu"
            @mouseleave="startHideCategoryMenu"
        >

            <button class="category-btn">
                <i class="fa-solid fa-bars"></i>
                Danh mục
            </button>

           <div
                class="mega-menu"
                :class="{ active: isCategoryMenuOpen }"
                @mouseenter="clearHideCategoryMenu"
                @mouseleave="startHideCategoryMenu"
            >

    <div class="mega-column">

        <h4>Điện thoại</h4>

        <a href="#">iPhone</a>

        <a href="#">Samsung</a>

        <a href="#">Xiaomi</a>

        <a href="#">OPPO</a>

    </div>

    <div class="mega-column">

        <h4>Laptop</h4>

        <a href="#">MacBook</a>

        <a href="#">Asus</a>

        <a href="#">Dell</a>

        <a href="#">HP</a>

    </div>

    <div class="mega-column">

        <h4>Phụ kiện</h4>

        <a href="#">Tai nghe</a>

        <a href="#">Sạc</a>

        <a href="#">Ốp lưng</a>

        <a href="#">Chuột</a>

    </div>

</div>

        </div>

        <!-- Tìm kiếm -->
        <div class="search-box">

            <input placeholder="Bạn cần tìm gì?">

            <button>
                <i class="fa-solid fa-magnifying-glass"></i>
            </button>

        </div>

        <!-- Action -->
        <div class="actions">

            <i class="fa-regular fa-user"></i>

            <i class="fa-regular fa-heart"></i>

            <i class="fa-solid fa-cart-shopping"></i>

        </div>

    </div>

</header>
</template>

<script setup>
import logo from "@/assets/logo.png";
import { ref, onMounted, onUnmounted } from "vue";

defineOptions({ name: "AppHeader" });

const isSticky = ref(false);
const isCategoryMenuOpen = ref(false);
let menuHideTimer = null;

const handleScroll = () => {
    isSticky.value = window.scrollY > 60;
};

const clearHideCategoryMenu = () => {
    if (menuHideTimer) {
        clearTimeout(menuHideTimer);
        menuHideTimer = null;
    }
};

const showCategoryMenu = () => {
    clearHideCategoryMenu();
    isCategoryMenuOpen.value = true;
};

const startHideCategoryMenu = () => {
    clearHideCategoryMenu();
    menuHideTimer = setTimeout(() => {
        isCategoryMenuOpen.value = false;
    }, 180);
};

onMounted(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll();
});

onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll);
    clearHideCategoryMenu();
});
</script>

<style>
.header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: #ffffff;
    height: 80px;
    box-shadow: 0 2px 16px rgba(0, 0, 0, .08);
    transition: background .25s ease, box-shadow .25s ease;
}

.header.sticky {
    background: rgba(255, 255, 255, 0.98);
    box-shadow: 0 12px 36px rgba(0, 0, 0, .14);
    backdrop-filter: blur(10px);
}

.header-container {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 0 20px;
}

.logo img {
    height: 48px;
    display: block;
}

/* Danh mục */

.category {
    position: relative;
}

.category-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 48px;
    padding: 0 22px;
    border: none;
    border-radius: 999px;
    background: #f7f7f7;
    color: #333;
    cursor: pointer;
    font-size: 15px;
    font-weight: 600;
    transition: background .2s ease, color .2s ease;
}

.category-btn:hover {
    background: #f0f0f0;
}

.mega-menu {
    position: absolute;
    top: calc(100% + 12px);
    left: 0;
    min-width: 520px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 18px 40px rgba(0, 0, 0, .14);
    display: none;
    overflow: hidden;
    z-index: 20;
    padding: 24px 20px;
    gap: 24px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.mega-menu.active {
    display: grid;
}

.mega-column {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.mega-column h4 {
    margin-bottom: 12px;
    font-size: 15px;
    font-weight: 700;
    color: #111;
}

.mega-menu a {
    color: #333;
    text-decoration: none;
    transition: color .2s ease;
}

.mega-menu a:hover {
    color: #ff0000;
}

/* Search */

.search-box {
    flex: 1;
    max-width: 650px;
    display: flex;
    height: 48px;
    border: 2px solid #ff0000;
    border-radius: 999px;
    overflow: hidden;
}

.search-box input {
    flex: 1;
    border: none;
    outline: none;
    padding: 0 18px;
    font-size: 15px;
    color: #333;
}

.search-box input::placeholder {
    color: #999;
}

.search-box button {
    width: 62px;
    border: none;
    background: #ff0000;
    color: #ffffff;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Actions */

.actions {
    display: flex;
    align-items: center;
    gap: 24px;
    font-size: 22px;
}

.actions i {
    cursor: pointer;
    transition: color .2s ease, transform .2s ease;
}

.actions i:hover {
    color: #ff0000;
    transform: translateY(-1px);
}

@media (max-width: 1080px) {
    .search-box {
        min-width: 280px;
    }
}

@media (max-width: 860px) {
    .header {
        height: auto;
        padding: 14px 0;
    }

    .header-container {
        flex-wrap: wrap;
        justify-content: center;
        gap: 16px;
        padding: 0 16px;
    }

    .category,
    .search-box,
    .actions {
        width: 100%;
    }

    .search-box {
        order: 3;
    }

    .actions {
        justify-content: center;
        order: 2;
        margin-top: 4px;
    }
}
.header{

    position: sticky;

    top: 0;

    z-index: 999;

    transition: .3s;

}

.header.sticky{

    height:70px;

    backdrop-filter: blur(18px);

    background:rgba(255,255,255,.95);

    box-shadow:0 5px 25px rgba(0,0,0,.08);

}

.mega-menu{

position:absolute;

top:70px;

left:0;

width:760px;

padding:35px;

background:white;

border-radius:20px;

display:none;

grid-template-columns:repeat(3,1fr);

gap:40px;

box-shadow:0 20px 45px rgba(0,0,0,.15);

}

.category:hover .mega-menu{

display:grid;

}

.mega-column h4{

margin-bottom:18px;

font-size:18px;

}

.mega-column a{

display:block;

padding:10px 0;

transition:.3s;

}

.mega-column a:hover{

color:#ff3b30;

padding-left:10px;

}
</style>