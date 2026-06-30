```vue
<template>
    <button
        :class="[
            'admin-btn',
            variant,
            { block }
        ]"
        :disabled="disabled"
        @click="$emit('click')"
    >
        <i
            v-if="icon"
            :class="icon"
        ></i>

        <slot />
    </button>
</template>

<script setup>

defineProps({

    variant:{
        type:String,
        default:"primary"
    },

    icon:{
        type:String,
        default:""
    },

    block:{
        type:Boolean,
        default:false
    },

    disabled:{
        type:Boolean,
        default:false
    }

});

defineEmits(["click"]);

</script>

<style scoped>

.admin-btn{

display:inline-flex;

align-items:center;

justify-content:center;

gap:10px;

padding:10px 20px;

border:none;

border-radius:10px;

cursor:pointer;

font-weight:600;

transition:.25s;

font-size:15px;

}

.block{

width:100%;

}

.primary{

background:#2563eb;

color:white;

}

.primary:hover{

background:#1d4ed8;

}

.success{

background:#16a34a;

color:white;

}

.success:hover{

background:#15803d;

}

.warning{

background:#f59e0b;

color:white;

}

.warning:hover{

background:#d97706;

}

.danger{

background:#dc2626;

color:white;

}

.danger:hover{

background:#b91c1c;

}

.secondary{

background:#e5e7eb;

color:#374151;

}

.secondary:hover{

background:#d1d5db;

}

.admin-btn:disabled{

opacity:.6;

cursor:not-allowed;

}

</style>

