```vue
<template>

<div class="table-wrapper">

<table>

<thead>

<tr>

<th>ID</th>

<th>Ảnh</th>

<th>Tên sản phẩm</th>

<th>Giá</th>

<th>Tồn kho</th>

<th>Trạng thái</th>

<th width="130">
Thao tác
</th>

</tr>

</thead>

<tbody>

<ProductRow

v-for="item in products"

:key="item.id"

:product="item"

@edit="$emit('edit',$event)"

@delete="$emit('delete',$event)"

/>

<tr v-if="products.length===0">

<td
colspan="7"
class="empty"
>

Không có dữ liệu

</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

import ProductRow from "./ProductRow.vue";

defineEmits([
"edit",
"delete"
]);

defineProps({

products:{
type:Array,
default:()=>[]
}

});

</script>

<style scoped>

.table-wrapper{

background:white;

border-radius:14px;

overflow:hidden;

box-shadow:0 4px 15px rgba(0,0,0,.05);

}

table{

width:100%;

border-collapse:collapse;

}

th{

background:#f8fafc;

padding:16px;

text-align:left;

font-weight:700;

}

td{

padding:16px;

border-top:1px solid #eee;

}

.empty{

text-align:center;

padding:40px;

color:#888;

}

</style>
```
