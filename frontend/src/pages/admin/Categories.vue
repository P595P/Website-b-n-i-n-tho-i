```vue
<template>

<div class="page">

    <div class="header">

        <h2>Quản lý danh mục</h2>

        <button @click="openCreate">

            <i class="fa-solid fa-plus"></i>

            Thêm danh mục

        </button>

    </div>

    <table>

        <thead>

            <tr>

                <th width="80">ID</th>

                <th>Tên danh mục</th>

                <th width="220">Thao tác</th>

            </tr>

        </thead>

        <tbody>

            <tr
                v-for="item in categories"
                :key="item.id"
            >

                <td>{{ item.id }}</td>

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
        :title="editing ? 'Cập nhật danh mục' : 'Thêm danh mục'"
    >

        <div class="form">

            <label>Tên danh mục</label>

            <input
                v-model="form.name"
            >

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

const showModal = ref(false);

const editing = ref(false);

const categories = ref([

    {
        id:1,
        name:"Điện thoại"
    },

    {
        id:2,
        name:"Máy tính bảng"
    },

    {
        id:3,
        name:"Phụ kiện"
    }

]);

const form = ref({

    id:null,

    name:""

});

function openCreate(){

    editing.value=false;

    form.value={

        id:null,

        name:""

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

function save(){

    if(editing.value){

        const index=categories.value.findIndex(

            i=>i.id===form.value.id

        );

        categories.value[index]={

            ...form.value

        };

    }else{

        categories.value.push({

            id:Date.now(),

            ...form.value

        });

    }

    showModal.value=false;

}

function remove(id){

    if(confirm("Xóa danh mục này?")){

        categories.value=categories.value.filter(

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

border-collapse:collapse;

background:white;

}

th{

background:#f5f5f5;

padding:14px;

text-align:left;

}

td{

padding:14px;

border-top:1px solid #eee;

}

.edit{

background:#2563eb;

color:white;

border:none;

padding:8px 14px;

border-radius:6px;

cursor:pointer;

margin-right:10px;

}

.delete{

background:#dc2626;

color:white;

border:none;

padding:8px 14px;

border-radius:6px;

cursor:pointer;

}

.form{

display:flex;

flex-direction:column;

gap:10px;

}

.form input{

height:42px;

padding:0 14px;

border:1px solid #ddd;

border-radius:8px;

}

.cancel{

background:#e5e7eb;

border:none;

padding:10px 20px;

border-radius:8px;

cursor:pointer;

margin-right:10px;

}

.save{

background:#2563eb;

color:white;

border:none;

padding:10px 20px;

border-radius:8px;

cursor:pointer;

}

</style>
```
