```vue
<template>
    <span
        class="badge"
        :class="statusClass"
    >
        {{ text }}
    </span>
</template>

<script setup>

import { computed } from "vue";

const props = defineProps({

    status:{
        type:String,
        default:"ACTIVE"
    }

});

const statusClass = computed(() => {

    switch(props.status){

        case "ACTIVE":
            return "success";

        case "INACTIVE":
            return "danger";

        default:
            return "warning";

    }

});

const text = computed(() => {

    switch(props.status){

        case "ACTIVE":
            return "Đang bán";

        case "INACTIVE":
            return "Ngừng bán";

        default:
            return "Khác";

    }

});

</script>

<style scoped>

.badge{

padding:6px 14px;

border-radius:999px;

font-size:13px;

font-weight:600;

display:inline-block;

}

.success{

background:#dcfce7;

color:#15803d;

}

.danger{

background:#fee2e2;

color:#dc2626;

}

.warning{

background:#fef3c7;

color:#b45309;

}

</style>
```
