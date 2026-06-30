<template>

<div class="box">

    <h2>Thông tin nhận hàng</h2>

    <div class="form-grid">

        <div class="form-group">

            <label>Họ và tên</label>

            <input
                type="text"
                placeholder="Nhập họ và tên"
            >

        </div>

        <div class="form-group">

            <label>Số điện thoại</label>

            <input
                type="text"
                placeholder="Nhập số điện thoại"
            >

        </div>

        <div class="form-group">

            <label>Email</label>

            <input
                type="email"
                placeholder="Nhập email"
            >

        </div>

        <div class="form-group">

            <label>Tỉnh / Thành phố</label>

            <select>

                <option>Chọn tỉnh / thành phố</option>

            </select>

        </div>

        <div class="form-group">

            <label>Quận / Huyện</label>

            <select>

                <option>Chọn quận / huyện</option>

            </select>

        </div>

        <div class="form-group">

            <label>Phường / Xã</label>

            <select>

                <option>Chọn phường / xã</option>

            </select>

        </div>

    </div>

    <div class="form-group">

        <label>Địa chỉ chi tiết</label>

        <input
            type="text"
            placeholder="Số nhà, tên đường..."
        >
    </div>

    <div class="form-group">

        <label>Ghi chú</label>

        <textarea
            rows="4"
            placeholder="Ghi chú cho đơn hàng..."
        ></textarea>

    </div>

</div>

</template>

<style scoped>

.box{

background:white;

padding:30px;

border-radius:20px;

margin-bottom:25px;

box-shadow:0 5px 20px rgba(0,0,0,.05);

}

.box h2{

font-size:26px;

margin-bottom:30px;

}

.form-grid{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:20px;

margin-bottom:20px;

}

.form-group{

display:flex;

flex-direction:column;

gap:10px;

margin-bottom:20px;

}

label{

font-weight:600;

}

input,
select,
textarea{

width:100%;

padding:14px;

border:1px solid #ddd;

border-radius:10px;

font-size:15px;

outline:none;

transition:.3s;

box-sizing:border-box;

}

input:focus,
select:focus,
textarea:focus{

border-color:#ff3b30;

}

textarea{

resize:vertical;

}

@media(max-width:768px){

.form-grid{

grid-template-columns:1fr;

}

}

</style>