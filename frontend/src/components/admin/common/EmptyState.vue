```vue
<template>

<div class="empty">

<i :class="icon"></i>

<h3>

{{ title }}

</h3>

<p>

{{ description }}

</p>

<slot/>

</div>

</template>

<script setup>

defineProps({

icon:{

type:String,

default:"fa-solid fa-box-open"

},

title:{

type:String,

default:"Không có dữ liệu"

},

description:{

type:String,

default:""

}

})

</script>

<style scoped>

.empty{

padding:70px 20px;

text-align:center;

}

.empty i{

font-size:60px;

color:#cbd5e1;

margin-bottom:20px;

}

.empty h3{

font-size:24px;

margin-bottom:10px;

}

.empty p{

color:#888;

margin-bottom:25px;

}

</style>
```
