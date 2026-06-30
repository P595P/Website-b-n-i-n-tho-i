```vue
<template>

<tr>

<td>{{ variant.sku }}</td>

<td>{{ variant.ram }}</td>

<td>{{ variant.rom }}</td>

<td>{{ variant.color }}</td>

<td>{{ money(variant.price) }}</td>

<td>{{ money(variant.discountPrice) }}</td>

<td>{{ variant.quantity }}</td>

<td>

<div class="actions">

<button
class="edit"
@click="$emit('edit',variant)"
>

<i class="fa-solid fa-pen"></i>

</button>

<button
class="copy"
@click="$emit('clone',variant)"
>

<i class="fa-solid fa-copy"></i>

</button>

<button
class="delete"
@click="$emit('delete',variant)"
>

<i class="fa-solid fa-trash"></i>

</button>

</div>

</td>

</tr>

</template>

<script setup>

defineProps({

variant:Object

});

defineEmits([

"edit",
"clone",
"delete"

]);

function money(price){

return Number(price).toLocaleString("vi-VN")+" ₫";

}

</script>

<style scoped>

.actions{

display:flex;

gap:8px;

}

button{

width:34px;

height:34px;

border:none;

border-radius:8px;

cursor:pointer;

color:white;

}

.edit{

background:#2563eb;

}

.copy{

background:#f59e0b;

}

.delete{

background:#dc2626;

}

</style>
```
