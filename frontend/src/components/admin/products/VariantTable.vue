```vue
<template>

<div class="wrapper">

<div class="top">

<h3>

Biến thể sản phẩm

</h3>

<button
@click="$emit('add')"
>

<i class="fa-solid fa-plus"></i>

Thêm biến thể

</button>

</div>

<table>

<thead>

<tr>

<th>SKU</th>

<th>RAM</th>

<th>ROM</th>

<th>Màu</th>

<th>Giá</th>

<th>Khuyến mãi</th>

<th>Kho</th>

<th width="150">

Thao tác

</th>

</tr>

</thead>

<tbody>

<VariantRow

v-for="item in variants"

:key="item.id"

:variant="item"

@edit="$emit('edit',$event)"

@clone="$emit('clone',$event)"

@delete="$emit('delete',$event)"

/>

<tr
v-if="variants.length===0"
>

<td
colspan="8"
class="empty"
>

Chưa có biến thể

</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

import VariantRow from "./VariantRow.vue";

defineProps({

variants:{
type:Array,
default:()=>[]
}

});

defineEmits([

"add",

"edit",

"clone",

"delete"

]);

</script>

<style scoped>

.wrapper{

margin-top:35px;

background:white;

border-radius:12px;

overflow:hidden;

box-shadow:0 5px 18px rgba(0,0,0,.05);

}

.top{

display:flex;

justify-content:space-between;

align-items:center;

padding:20px;

}

.top button{

height:42px;

padding:0 18px;

background:#2563eb;

color:white;

border:none;

border-radius:8px;

cursor:pointer;

}

table{

width:100%;

border-collapse:collapse;

}

th{

background:#f8fafc;

padding:15px;

text-align:left;

}

td{

padding:15px;

border-top:1px solid #eee;

}

.empty{

text-align:center;

padding:30px;

color:#777;

}

</style>
```
