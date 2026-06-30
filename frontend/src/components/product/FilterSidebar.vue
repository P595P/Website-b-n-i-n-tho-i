<template>

    <aside class="filter-sidebar">

        <div class="filter-header">

            <h3>Bộ lọc</h3>

            <button class="clear-btn">
                Xóa tất cả
            </button>

        </div>

        <!-- Thương hiệu -->

        <div class="filter-group">

            <h4>Thương hiệu</h4>

            <div class="option-list">

                <button
                    v-for="brand in brands"
                    :key="brand"
                >
                    {{ brand }}
                </button>

            </div>

        </div>

        <!-- Giá -->

        <div class="filter-group">

            <h4>Khoảng giá</h4>

            <div class="option-list">

                <button
                    v-for="price in prices"
                    :key="price"
                >
                    {{ price }}
                </button>

            </div>

        </div>

        <!-- RAM -->

        <div class="filter-group">

            <h4>RAM</h4>

            <div class="option-list">

                <button
                    v-for="ram in rams"
                    :key="ram"
                >
                    {{ ram }}
                </button>

            </div>

        </div>

        <!-- ROM -->

        <div class="filter-group">

            <h4>Bộ nhớ</h4>

            <div class="option-list">

                <button
                    v-for="rom in roms"
                    :key="rom"
                >
                    {{ rom }}
                </button>

            </div>

        </div>

    </aside>

</template>

<script setup>

const brands = [
    "Apple",
    "Samsung",
    "Xiaomi",
    "OPPO",
    "Vivo",
    "Realme"
];

const prices = [
    "Dưới 10 triệu",
    "10 - 20 triệu",
    "20 - 30 triệu",
    "Trên 30 triệu"
];

const rams = [
    "4GB",
    "6GB",
    "8GB",
    "12GB",
    "16GB"
];

const roms = [
    "128GB",
    "256GB",
    "512GB",
    "1TB"
];

</script>

<style scoped>

.filter-sidebar{

display:flex;

flex-direction:column;

gap:30px;

}

.filter-header{

display:flex;

justify-content:space-between;

align-items:center;

padding-bottom:20px;

border-bottom:1px solid #eee;

}

.filter-header h3{

font-size:22px;

}

.clear-btn{

border:none;

background:none;

color:#ff3b30;

cursor:pointer;

font-weight:600;

}

.filter-group h4{

font-size:17px;

margin-bottom:15px;

}

.option-list{

display:flex;

flex-wrap:wrap;

gap:10px;

}

.option-list button{

padding:10px 16px;

border:1px solid #ddd;

background:white;

border-radius:999px;

cursor:pointer;

transition:.3s;

font-size:14px;

}

.option-list button:hover{

background:#111;

color:white;

border-color:#111;

}

</style>