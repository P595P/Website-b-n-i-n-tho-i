
<template>
    <div class="toolbar">

        <div class="left">

            <div class="search-box">

                <i class="fa-solid fa-magnifying-glass"></i>

                <input
                    v-model="keyword"
                    type="text"
                    placeholder="Tìm kiếm sản phẩm..."
                    @input="emitSearch"
                >

            </div>

            <select
                v-model="status"
                @change="emitFilter"
            >
                <option value="">Tất cả trạng thái</option>
                <option value="ACTIVE">Đang bán</option>
                <option value="INACTIVE">Ngừng bán</option>
            </select>

        </div>

        <button
            class="add-btn"
            @click="$emit('add')"
        >
            <i class="fa-solid fa-plus"></i>
            Thêm sản phẩm
        </button>

    </div>
</template>

<script setup>
import { ref } from "vue";

const emit = defineEmits([
    "search",
    "filter-status",
    "add"
]);

const keyword = ref("");
const status = ref("");

function emitSearch() {
    emit("search", keyword.value);
}

function emitFilter() {
    emit("filter-status", status.value);
}
</script>

<style scoped>

.toolbar{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:20px;

gap:20px;

flex-wrap:wrap;

}

.left{

display:flex;

gap:15px;

align-items:center;

}

.search-box{

display:flex;

align-items:center;

width:320px;

height:44px;

padding:0 15px;

border:1px solid #d1d5db;

border-radius:10px;

background:#fff;

}

.search-box i{

color:#6b7280;

margin-right:10px;

}

.search-box input{

flex:1;

border:none;

outline:none;

font-size:14px;

background:transparent;

}

select{

height:44px;

padding:0 15px;

border:1px solid #d1d5db;

border-radius:10px;

background:#fff;

cursor:pointer;

}

.add-btn{

display:flex;

align-items:center;

gap:8px;

padding:0 18px;

height:44px;

background:#2563eb;

color:#fff;

border:none;

border-radius:10px;

cursor:pointer;

font-weight:600;

transition:.2s;

}

.add-btn:hover{

background:#1d4ed8;

}

</style>

