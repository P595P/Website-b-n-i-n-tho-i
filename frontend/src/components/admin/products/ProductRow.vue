```vue
<template>

<tr>

<td>{{ product.id }}</td>

<td>

<img
:src="product.image"
class="thumb"
>

</td>

<td>{{ product.name }}</td>

<td>{{ formatPrice(product.price) }}</td>

<td>{{ product.stock }}</td>

<td>

<StatusBadge :status="product.status"/>

</td>

<td>

<div class="actions">

<button
class="edit"
@click="$emit('edit',product)"
>

<i class="fa-solid fa-pen"></i>

</button>

<button
class="delete"
@click="$emit('delete',product)"
>

<i class="fa-solid fa-trash"></i>

</button>

</div>

</td>

</tr>

</template>

<script setup>

import StatusBadge from "./StatusBadge.vue";

defineEmits([
"edit",
"delete"
]);

defineProps({

product:Object

});

function formatPrice(price){

return Number(price).toLocaleString("vi-VN")+" ₫";

}

</script>

<style scoped>

.thumb{

width:65px;

height:65px;

object-fit:cover;

border-radius:10px;

border:1px solid #eee;

}

.actions{

display:flex;

gap:10px;

}

button{

width:38px;

height:38px;

border:none;

border-radius:8px;

cursor:pointer;

color:white;

}

.edit{

background:#2563eb;

}

.delete{

background:#dc2626;

}

</style>
```
