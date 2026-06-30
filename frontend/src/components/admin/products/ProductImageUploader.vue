```vue
<template>

<div class="uploader">

    <div
        class="dropzone"
        @click="chooseFile"
        @dragover.prevent
        @drop.prevent="handleDrop"
    >

        <input
            ref="fileInput"
            type="file"
            accept="image/*"
            multiple
            hidden
            @change="handleChange"
        >

        <i class="fa-solid fa-cloud-arrow-up"></i>

        <h3>

            Kéo ảnh vào đây

        </h3>

        <p>

            hoặc bấm để chọn ảnh

        </p>

    </div>

    <div
        class="preview"
        v-if="images.length"
    >

        <div
            class="image-card"
            v-for="(item,index) in images"
            :key="index"
        >

            <img
                :src="item.preview"
            >

            <button
                @click="remove(index)"
            >

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

    </div>

</div>

</template>

<script setup>

import { ref, watch } from "vue";

const emit = defineEmits([
    "update:modelValue"
]);

const props = defineProps({

    modelValue:{
        type:Array,
        default:()=>[]
    }

});

const fileInput = ref();

const images = ref([]);

watch(()=>props.modelValue,()=>{

    images.value=[...props.modelValue];

},{
    immediate:true
});

function chooseFile(){

    fileInput.value.click();

}

function handleChange(event){

    addFiles(event.target.files);

}

function handleDrop(event){

    addFiles(event.dataTransfer.files);

}

function addFiles(files){

    Array.from(files).forEach(file=>{

        images.value.push({

            file,

            preview:URL.createObjectURL(file)

        });

    });

    emit(
        "update:modelValue",
        images.value
    );

}

function remove(index){

    images.value.splice(index,1);

    emit(
        "update:modelValue",
        images.value
    );

}

</script>

<style scoped>

.dropzone{

border:2px dashed #cbd5e1;

padding:40px;

border-radius:12px;

cursor:pointer;

text-align:center;

background:#f8fafc;

transition:.2s;

}

.dropzone:hover{

background:#eff6ff;

border-color:#2563eb;

}

.dropzone i{

font-size:42px;

color:#2563eb;

margin-bottom:15px;

}

.preview{

display:grid;

grid-template-columns:repeat(auto-fill,minmax(130px,1fr));

gap:15px;

margin-top:20px;

}

.image-card{

position:relative;

border-radius:10px;

overflow:hidden;

border:1px solid #ddd;

}

.image-card img{

width:100%;

height:120px;

object-fit:cover;

display:block;

}

.image-card button{

position:absolute;

top:8px;

right:8px;

width:34px;

height:34px;

border:none;

border-radius:50%;

background:#dc2626;

color:white;

cursor:pointer;

}

</style>
```
