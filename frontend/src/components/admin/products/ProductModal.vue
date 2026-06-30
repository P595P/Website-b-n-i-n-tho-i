```vue
<template>

<Teleport to="body">

<div
v-if="modelValue"
class="overlay"
>

<div class="modal">

<div class="header">

<h2>

{{ title }}

</h2>

<button
class="close"
@click="$emit('update:modelValue',false)"
>

<i class="fa-solid fa-xmark"></i>

</button>

</div>

<div class="body">

<slot/>

</div>

</div>

</div>

</Teleport>

</template>

<script setup>

defineProps({

modelValue:Boolean,

title:String

});

defineEmits([

"update:modelValue"

]);

</script>

<style scoped>

.overlay{

position:fixed;

inset:0;

background:rgba(0,0,0,.45);

display:flex;

justify-content:center;

align-items:center;

z-index:9999;

}

.modal{

width:720px;

max-width:95%;

background:white;

border-radius:14px;

overflow:hidden;

}

.header{

display:flex;

justify-content:space-between;

align-items:center;

padding:18px 24px;

border-bottom:1px solid #eee;

}

.body{

padding:24px;

}

.close{

background:none;

border:none;

font-size:22px;

cursor:pointer;

}

</style>
```
