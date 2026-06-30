<template>

<div class="orders">

<h2>Đơn hàng mới</h2>

<table>

<thead>

<tr>

<th>Mã</th>

<th>Khách hàng</th>

<th>Tổng tiền</th>

<th>Trạng thái</th>

</tr>

</thead>

<tbody>

<tr
v-for="item in orders"
:key="item.id"
>

<td>#{{ item.id }}</td>

<td>{{ item.customer }}</td>

<td>{{ item.total }}</td>

<td>{{ item.status }}</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

const orders=[

{

id:1024,

customer:"Nguyễn Văn A",

total:"29.990.000",

status:"Đã thanh toán"

},

{

id:1025,

customer:"Trần Văn B",

total:"18.990.000",

status:"Đang giao"

},

{

id:1026,

customer:"Lê Văn C",

total:"12.990.000",

status:"Chờ xác nhận"

}

]

</script>

<style scoped>

.orders{

background:white;

padding:25px;

border-radius:16px;

margin-top:30px;

box-shadow:0 4px 15px rgba(0,0,0,.06);

}

table{

width:100%;

border-collapse:collapse;

margin-top:20px;

}

th,td{

padding:14px;

text-align:left;

border-bottom:1px solid #eee;

}

th{

background:#f8f9fb;

}

</style>