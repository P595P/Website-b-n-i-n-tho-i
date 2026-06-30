<template>
    <div class="card">
        <div class="icon">
            <i :class="icon"></i>
        </div>

        <div class="content">
            <h3>{{ title }}</h3>
            <h2>{{ value }}</h2>
        </div>
    </div>
</template>

<script setup>

defineProps({

    title: String,

    value: [String, Number],

    icon: String

});

</script>

<style scoped>

.card{

background:white;

padding:24px;

border-radius:16px;

display:flex;

align-items:center;

gap:20px;

box-shadow:0 4px 15px rgba(0,0,0,.06);

transition:.3s;

}

.card:hover{

transform:translateY(-4px);

}

.icon{

width:64px;

height:64px;

border-radius:50%;

display:flex;

justify-content:center;

align-items:center;

background:#eef4ff;

font-size:28px;

color:#2563eb;

}

.content h3{

font-size:15px;

color:#777;

margin-bottom:8px;

}

.content h2{

font-size:30px;

font-weight:700;

}

</style>