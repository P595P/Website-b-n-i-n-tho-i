```vue
<template>

<div class="grid">

<div>

<label>SKU</label>

<input
v-model="variant.sku"
type="text"
>

</div>

<div>

<label>RAM</label>

<select
v-model="variant.ram"
>

<option>8GB</option>

<option>12GB</option>

<option>16GB</option>

<option>24GB</option>

</select>

</div>

<div>

<label>ROM</label>

<select
v-model="variant.rom"
>

<option>128GB</option>

<option>256GB</option>

<option>512GB</option>

<option>1TB</option>

</select>

</div>

<div>

<label>Màu</label>

<input
v-model="variant.color"
>

</div>

<div>

<label>Giá</label>

<input
v-model.number="variant.price"
type="number"
>

</div>

<div>

<label>Giá KM</label>

<input
v-model.number="variant.discountPrice"
type="number"
>

</div>

<div>

<label>Tồn kho</label>

<input
v-model.number="variant.quantity"
type="number"
>

</div>

</div>

</template>

<script setup>

defineProps({

variant:Object

});

</script>

<style scoped>

.grid{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:20px;

}

label{

display:block;

margin-bottom:8px;

font-weight:600;

}

input,
select{

width:100%;

height:44px;

padding:0 14px;

border:1px solid #ddd;

border-radius:8px;

}

</style>
```
