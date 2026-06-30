```vue
<template>

<Teleport to="body">

<transition name="fade">

<div
v-if="modelValue"
class="overlay"
>

<div class="modal">

<div class="icon">

<i class="fa-solid fa-triangle-exclamation"></i>

</div>

<h2>

{{ title }}

</h2>

<p>

{{ message }}

</p>

<div class="actions">

<AdminButton
variant="secondary"
@click="$emit('update:modelValue',false)"
>

Huỷ

</AdminButton>

<AdminButton
variant="danger"
@click="confirm"
>

Xác nhận

</AdminButton>

</div>

</div>

</div>

</transition>

</Teleport>

</template>

<script setup>

import AdminButton from "./AdminButton.vue";

const props = defineProps({

modelValue:Boolean,

title:{
type:String,
default:"Xác nhận"
},

message:{
type:String,
default:"Bạn có chắc chắn muốn thực hiện hành động này?"
}

});

const emit=defineEmits([

"update:modelValue",

"confirm"

]);

function confirm(){

emit("confirm");

emit("update:modelValue",false);

}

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

width:430px;

background:white;

border-radius:18px;

padding:35px;

text-align:center;

box-shadow:0 10px 30px rgba(0,0,0,.15);

}

.icon{

font-size:55px;

color:#f59e0b;

margin-bottom:20px;

}

h2{

margin-bottom:15px;

font-size:24px;

}

p{

color:#666;

line-height:1.6;

margin-bottom:30px;

}

.actions{

display:flex;

justify-content:center;

gap:15px;

}

.fade-enter-active,

.fade-leave-active{

transition:.25s;

}

.fade-enter-from,

.fade-leave-to{

opacity:0;

}

</style>
```
