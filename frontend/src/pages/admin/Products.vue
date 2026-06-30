```vue
<template>

<div class="products-page">

<div class="page-header">

<div>

<h1>Quản lý sản phẩm</h1>

<p>{{ productStore.totalProducts }} sản phẩm</p>

</div>

</div>

<ProductToolbar
@search="handleSearch"
@filter-status="handleFilterStatus"
@add="openCreate"
/>

<ProductTable
:products="filteredProducts"
@edit="openEdit"
@delete="removeProduct"
/>

<ProductPagination
:currentPage="1"
:totalPages="1"
/>

<ProductModal
v-model="showModal"
:title="editing ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'"
>

<ProductForm
:product="form"
/>

<div class="footer">

<button
class="cancel"
@click="showModal=false"
>

Hủy

</button>

<button
class="save"
@click="saveProduct"
>

Lưu

</button>

</div>

</ProductModal>

</div>

</template>

<script setup>

import { ref, computed, onMounted } from "vue";

import { useProductStore } from "@/stores/product";

import ProductToolbar from "@/components/admin/products/ProductToolbar.vue";
import ProductTable from "@/components/admin/products/ProductTable.vue";
import ProductPagination from "@/components/admin/products/ProductPagination.vue";
import ProductModal from "@/components/admin/products/ProductModal.vue";
import ProductForm from "@/components/admin/products/ProductForm.vue";

const productStore = useProductStore();

const keyword = ref("");

const status = ref("");

const showModal = ref(false);

const editing = ref(false);

const form = ref({

id:null,

name:"",

price:0,

stock:0,

status:"ACTIVE",

image:"https://placehold.co/120x120"

});

onMounted(async()=>{

await productStore.fetchProducts();

});

const filteredProducts = computed(()=>{

return productStore.products.filter(item=>{

const matchKeyword=item.name.toLowerCase().includes(keyword.value.toLowerCase());

const matchStatus=!status.value || item.status===status.value;

return matchKeyword && matchStatus;

});

});

function handleSearch(value){

keyword.value=value;

}

function handleFilterStatus(value){

status.value=value;

}

function openCreate(){

editing.value=false;

form.value={

id:null,

name:"",

price:0,

stock:0,

status:"ACTIVE",

image:"https://placehold.co/120x120"

};

showModal.value=true;

}

function openEdit(product){

editing.value=true;

form.value={

...product

};

showModal.value=true;

}

function saveProduct(){

if(editing.value){

productStore.updateProduct(form.value);

}else{

productStore.addProduct(form.value);

}

showModal.value=false;

}

function removeProduct(product){

if(confirm("Xóa sản phẩm này?")){

productStore.deleteProduct(product.id);

}

}

</script>

<style scoped>

.products-page{

padding:30px;

}

.page-header{

display:flex;

justify-content:space-between;

margin-bottom:25px;

}

.page-header h1{

font-size:30px;

font-weight:700;

}

.footer{

display:flex;

justify-content:flex-end;

gap:15px;

margin-top:25px;

}

.footer button{

width:120px;

height:42px;

border:none;

border-radius:8px;

cursor:pointer;

font-weight:600;

}

.cancel{

background:#e5e7eb;

}

.save{

background:#2563eb;

color:white;

}

</style>
```
