```vue
<template>

<Teleport to="body">

<div
v-if="modelValue"
class="overlay"
>

<div class="dialog">

<div class="icon">

<i class="fa-solid fa-triangle-exclamation"></i>

</div>

<h2>

Xác nhận xóa

</h2>

<p>

{{ message }}

</p>

<div class="actions">

<button
class="cancel"
@click="$emit('update:modelValue',false)"
>

Hủy

</button>

<button
class="delete"
@click="confirmDelete"
>

Xóa

</button>

</div>

</div>

</div>

</Teleport>

</template>

<script setup>

const props=defineProps({

modelValue:Boolean,

message:{
type:String,
default:"Bạn có chắc chắn muốn xóa?"
}

});

const emit=defineEmits([

"update:modelValue",

"confirm"

]);

function confirmDelete(){

emit("confirm");

emit("update:modelValue",false);

}

</script>

<style scoped>

.overlay{

position:fixed;

inset:0;

background:rgba(0,0,0,.4);

display:flex;

justify-content:center;

align-items:center;

z-index:9999;

}

.dialog{

width:420px;

background:white;

border-radius:14px;

padding:30px;

text-align:center;

}

.icon{

width:80px;

height:80px;

margin:auto;

border-radius:50%;

background:#fee2e2;

display:flex;

justify-content:center;

align-items:center;

font-size:34px;

color:#dc2626;

margin-bottom:20px;

}

h2{

margin-bottom:10px;

}

p{

color:#666;

margin-bottom:30px;

}

.actions{

display:flex;

justify-content:center;

gap:15px;

}

.actions button{

width:120px;

height:44px;

border:none;

border-radius:8px;

cursor:pointer;

font-weight:600;

}

.cancel{

background:#e5e7eb;

}

.delete{

background:#dc2626;

color:white;

}

</style>
```
