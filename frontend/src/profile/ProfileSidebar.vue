<template>

    <aside class="sidebar">

        <!-- User -->

        <div class="user-info">

            <img
                src="https://i.pravatar.cc/150?img=12"
                alt="Avatar"
            >

            <h3>Nguyễn Tấn Phúc</h3>

            <p>nguyentanphuc@gmail.com</p>

        </div>

        <!-- Menu -->

        <nav>

            <RouterLink
                to="/profile"
                class="menu-item"
                active-class="active"
            >
                <i class="fa-regular fa-user"></i>
                Hồ sơ
            </RouterLink>

            <RouterLink
                to="/profile/orders"
                class="menu-item"
            >
                <i class="fa-solid fa-box"></i>
                Đơn hàng
            </RouterLink>

            <RouterLink
                to="/profile/address"
                class="menu-item"
            >
                <i class="fa-solid fa-location-dot"></i>
                Địa chỉ
            </RouterLink>

            <RouterLink
                to="/profile/wishlist"
                class="menu-item"
            >
                <i class="fa-regular fa-heart"></i>
                Yêu thích
            </RouterLink>

            <RouterLink
                to="/profile/vouchers"
                class="menu-item"
            >
                <i class="fa-solid fa-ticket"></i>
                Voucher
            </RouterLink>

            <RouterLink
                to="/profile/change-password"
                class="menu-item"
            >
                <i class="fa-solid fa-lock"></i>
                Đổi mật khẩu
            </RouterLink>

            <RouterLink
                to="/profile/notifications"
                class="menu-item"
            >
                <i class="fa-regular fa-bell"></i>
                Thông báo
            </RouterLink>

            <button class="logout">

                <i class="fa-solid fa-right-from-bracket"></i>

                Đăng xuất

            </button>

        </nav>

    </aside>

</template>

<script setup>

// Sau này sẽ lấy dữ liệu từ Pinia hoặc API

</script>

<style scoped>

.sidebar{

background:#fff;

border-radius:18px;

padding:30px;

box-shadow:0 8px 25px rgba(0,0,0,.06);

}

.user-info{

text-align:center;

padding-bottom:25px;

border-bottom:1px solid #eee;

margin-bottom:25px;

}

.user-info img{

width:90px;

height:90px;

border-radius:50%;

object-fit:cover;

margin-bottom:15px;

}

.user-info h3{

font-size:20px;

margin-bottom:6px;

}

.user-info p{

font-size:14px;

color:#777;

}

nav{

display:flex;

flex-direction:column;

gap:10px;

}

.menu-item{

display:flex;

align-items:center;

gap:12px;

padding:14px 18px;

border-radius:12px;

text-decoration:none;

color:#333;

font-weight:500;

transition:.3s;

}

.menu-item:hover{

background:#fff5f5;

color:#ff3b30;

}

.menu-item.active{

background:#ff3b30;

color:#fff;

}

.logout{

margin-top:20px;

padding:14px;

border:none;

border-radius:12px;

background:#f5f5f5;

cursor:pointer;

display:flex;

align-items:center;

justify-content:center;

gap:10px;

font-size:15px;

font-weight:600;

transition:.3s;

}

.logout:hover{

background:#ff3b30;

color:#fff;

}

@media(max-width:992px){

.sidebar{

padding:20px;

}

}

</style>