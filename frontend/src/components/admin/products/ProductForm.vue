```vue
<template>

<form class="product-form">

    <div class="grid">

        <div class="field full">
            <label>Tên sản phẩm</label>
            <input v-model="product.name" type="text">
        </div>

        <div class="field">
            <label>Danh mục</label>
            <select v-model="product.categoryId">
                <option value="">Chọn danh mục</option>
                <option value="1">Điện thoại</option>
                <option value="2">Máy tính bảng</option>
            </select>
        </div>

        <div class="field">
            <label>Thương hiệu</label>
            <select v-model="product.brandId">
                <option value="">Chọn thương hiệu</option>
                <option value="1">Apple</option>
                <option value="2">Samsung</option>
                <option value="3">Xiaomi</option>
                <option value="4">OPPO</option>
            </select>
        </div>

        <div class="field">
            <label>Giá bán</label>
            <input
                type="number"
                v-model.number="product.price"
            >
        </div>

        <div class="field">
            <label>Giá khuyến mãi</label>
            <input
                type="number"
                v-model.number="product.discountPrice"
            >
        </div>

        <div class="field">
            <label>Số lượng</label>
            <input
                type="number"
                v-model.number="product.quantity"
            >
        </div>

        <div class="field">
            <label>Trạng thái</label>
            <select v-model="product.status">
                <option value="ACTIVE">Đang bán</option>
                <option value="INACTIVE">Ngừng bán</option>
            </select>
        </div>

        <div class="field">
            <label>RAM</label>
            <input v-model="product.ram">
        </div>

        <div class="field">
            <label>ROM</label>
            <input v-model="product.rom">
        </div>

        <div class="field">
            <label>Chip</label>
            <input v-model="product.cpu">
        </div>

        <div class="field">
            <label>Màn hình</label>
            <input v-model="product.screen">
        </div>

        <div class="field">
            <label>Camera sau</label>
            <input v-model="product.cameraRear">
        </div>

        <div class="field">
            <label>Camera trước</label>
            <input v-model="product.cameraFront">
        </div>

        <div class="field">
            <label>Pin</label>
            <input v-model="product.battery">
        </div>

        <div class="field">
            <label>Sạc</label>
            <input v-model="product.charging">
        </div>

        <div class="field">
            <label>Hệ điều hành</label>
            <input v-model="product.operatingSystem">
        </div>

        <div class="field">
            <label>Màu sắc</label>
            <input v-model="product.color">
        </div>

        <div class="field">
            <label>Bảo hành</label>
            <input v-model="product.warranty">
        </div>

        <div class="field full">
            <label>Mô tả ngắn</label>
            <textarea
                rows="3"
                v-model="product.shortDescription"
            />
        </div>

        <div class="field full">
            <label>Mô tả chi tiết</label>
            <textarea
                rows="6"
                v-model="product.description"
            />
        </div>

        <div class="field full">
            <label>Hình ảnh sản phẩm</label>

            <ProductImageUploader
                v-model="product.images"
            />
        </div>

    </div>

</form>

</template>

<script setup>

import ProductImageUploader from "./ProductImageUploader.vue";

defineProps({

product:Object

});

</script>

<style scoped>

.product-form{

max-height:70vh;

overflow-y:auto;

padding-right:10px;

}

.grid{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:20px;

}

.field{

display:flex;

flex-direction:column;

}

.full{

grid-column:1/3;

}

label{

margin-bottom:8px;

font-weight:600;

}

input,
select,
textarea{

border:1px solid #d1d5db;

border-radius:8px;

padding:10px 14px;

font-size:14px;

}

textarea{

resize:vertical;

}

</style>
```
