```vue
<template>

<div class="admin-card">

<div
v-if="title"
class="card-header"
>

<h2>

{{ title }}

</h2>

<slot name="header"/>

</div>

<div class="card-body">

<slot/>

</div>

</div>

</template>

<script setup>

defineProps({

title:{

type:String,

default:""

}

})

</script>

<style scoped>

.admin-card{

background:white;

border-radius:16px;

box-shadow:0 4px 15px rgba(0,0,0,.05);

overflow:hidden;

}

.card-header{

display:flex;

justify-content:space-between;

align-items:center;

padding:20px 24px;

border-bottom:1px solid #eee;

}

.card-header h2{

font-size:20px;

font-weight:700;

}

.card-body{

padding:24px;

}

</style>
```
