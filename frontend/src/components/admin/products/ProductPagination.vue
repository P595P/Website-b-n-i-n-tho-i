```vue
<template>

<div class="pagination">

<button
:disabled="currentPage===1"
>

<i class="fa-solid fa-angle-left"></i>

</button>

<span>

Trang {{ currentPage }} / {{ totalPages }}

</span>

<button
:disabled="currentPage===totalPages"
>

<i class="fa-solid fa-angle-right"></i>

</button>

</div>

</template>

<script setup>

defineProps({

currentPage:Number,

totalPages:Number

});

</script>

<style scoped>

.pagination{

display:flex;

justify-content:flex-end;

align-items:center;

gap:15px;

padding-top:25px;

}

button{

width:38px;

height:38px;

border:none;

border-radius:8px;

background:#2563eb;

color:white;

cursor:pointer;

}

button:disabled{

opacity:.4;

cursor:not-allowed;

}

</style>
```
