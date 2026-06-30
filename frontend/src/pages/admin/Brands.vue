```vue
<template>

<div class="page">

    <div class="header">

        <h2>Quản lý thương hiệu</h2>

        <button @click="openCreate">

            <i class="fa-solid fa-plus"></i>

            Thêm thương hiệu

        </button>

    </div>

    <table>

        <thead>

        <tr>

            <th width="80">ID</th>

            <th width="90">Logo</th>

            <th>Tên thương hiệu</th>

            <th width="220">Thao tác</th>

        </tr>

        </thead>

        <tbody>

        <tr
            v-for="item in brands"
            :key="item.id"
        >

            <td>{{ item.id }}</td>

            <td>

                <img
                    :src="item.logo"
                    class="logo"
                >

            </td>

            <td>{{ item.name }}</td>

            <td>

                <button
                    class="edit"
                    @click="edit(item)"
                >

                    Sửa

                </button>

                <button
                    class="delete"
                    @click="remove(item.id)"
                >

                    Xóa

                </button>

            </td>

        </tr>

        </tbody>

    </table>

    <ProductModal
        v-model="showModal"
        :title="editing ? 'Cập nhật thương hiệu' : 'Thêm thương hiệu'"
    >

        <div class="form">

            <div>

                <label>Tên thương hiệu</label>

                <input
                    v-model="form.name"
                >

            </div>

            <div>

                <label>Logo</label>

                <input
                    type="file"
                    accept="image/*"
                    @change="chooseLogo"
                >

            </div>

            <div
                v-if="form.logo"
                class="preview"
            >

                <img
                    :src="form.logo"
                >

            </div>

        </div>

        <template #footer>

            <button
                class="cancel"
                @click="showModal=false"
            >

                Hủy

            </button>

            <button
                class="save"
                @click="save"
            >

                Lưu

            </button>

        </template>

    </ProductModal>

</div>

</template>

<script setup>

import { ref } from "vue";

import ProductModal from "@/components/admin/products/ProductModal.vue";

const showModal=ref(false);

const editing=ref(false);

const brands=ref([

{
id:1,
name:"Apple",
logo:"https://placehold.co/60x60"
},

{
id:2,
name:"Samsung",
logo:"https://placehold.co/60x60"
},

{
id:3,
name:"Xiaomi",
logo:"https://placehold.co/60x60"
},

{
id:4,
name:"OPPO",
logo:"https://placehold.co/60x60"
}

]);

const form=ref({

id:null,

name:"",

logo:""

});

function openCreate(){

editing.value=false;

form.value={

id:null,

name:"",

logo:""

};

showModal.value=true;

}

function edit(item){

editing.value=true;

form.value={

...item

};

showModal.value=true;

}

function chooseLogo(event){

const file=event.target.files[0];

if(!file) return;

form.value.logo=URL.createObjectURL(file);

}

function save(){

if(editing.value){

const index=brands.value.findIndex(

i=>i.id===form.value.id

);

brands.value[index]={

...form.value

};

}else{

brands.value.push({

id:Date.now(),

...form.value

});

}

showModal.value=false;

}

function remove(id){

if(confirm("Xóa thương hiệu này?")){

brands.value=brands.value.filter(

i=>i.id!==id

);

}

}

</script>

<style scoped>

.page{

padding:30px;

}

.header{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:25px;

}

.header button{

height:42px;

padding:0 20px;

background:#2563eb;

color:white;

border:none;

border-radius:8px;

cursor:pointer;

}

table{

width:100%;

background:white;

border-collapse:collapse;

}

th{

background:#f5f5f5;

padding:15px;

text-align:left;

}

td{

padding:15px;

border-top:1px solid #eee;

}

.logo{

width:55px;

height:55px;

object-fit:contain;

}

.form{

display:flex;

flex-direction:column;

gap:18px;

}

label{

display:block;

margin-bottom:8px;

font-weight:600;

}

input{

width:100%;

height:44px;

padding:0 14px;

border:1px solid #ddd;

border-radius:8px;

}

.preview{

display:flex;

justify-content:center;

}

.preview img{

width:120px;

height:120px;

object-fit:contain;

border:1px solid #ddd;

border-radius:10px;

}

.edit{

background:#2563eb;

color:white;

border:none;

padding:8px 15px;

border-radius:6px;

cursor:pointer;

margin-right:10px;

}

.delete{

background:#dc2626;

color:white;

border:none;

padding:8px 15px;

border-radius:6px;

cursor:pointer;

}

.cancel{

background:#e5e7eb;

border:none;

padding:10px 18px;

border-radius:8px;

cursor:pointer;

margin-right:10px;

}

.save{

background:#2563eb;

color:white;

border:none;

padding:10px 18px;

border-radius:8px;

cursor:pointer;

}

</style>
```
