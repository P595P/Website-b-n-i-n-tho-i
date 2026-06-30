<template>

    <div class="pagination">

        <button
            class="page-btn"
            :disabled="currentPage === 1"
        >
            <i class="fa-solid fa-chevron-left"></i>
        </button>

        <button
            v-for="page in totalPages"
            :key="page"
            class="page-btn"
            :class="{ active: page === currentPage }"
        >
            {{ page }}
        </button>

        <button
            class="page-btn"
            :disabled="currentPage === totalPages"
        >
            <i class="fa-solid fa-chevron-right"></i>
        </button>

    </div>

</template>

<script setup>

defineProps({

    currentPage:{
        type:Number,
        default:1
    },

    totalPages:{
        type:Number,
        default:5
    }

})

</script>

<style scoped>

.pagination{

margin-top:45px;

display:flex;

justify-content:center;

align-items:center;

gap:12px;

flex-wrap:wrap;

}

.page-btn{

width:45px;

height:45px;

border:none;

border-radius:12px;

background:#f5f5f7;

cursor:pointer;

transition:.3s;

font-weight:600;

}

.page-btn:hover{

background:#111;

color:white;

}

.page-btn.active{

background:#ff3b30;

color:white;

}

.page-btn:disabled{

opacity:.4;

cursor:not-allowed;

}

</style>