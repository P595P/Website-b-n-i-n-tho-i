<template>

    <aside class="profile-sidebar">

        <!-- User Info -->
        <div class="user-card">

            <div class="avatar">

                <img
                    :src="user.avatar"
                    :alt="user.fullName"
                >

                <button
                    class="edit-avatar"
                    title="Đổi ảnh đại diện"
                >
                    <i class="fa-solid fa-camera"></i>
                </button>

            </div>

            <h3>{{ user.fullName }}</h3>

            <p>{{ user.email }}</p>

            <span class="member-badge">

                Thành viên

            </span>

        </div>

        <!-- Navigation -->
        <nav class="sidebar-menu">

            <RouterLink
                to="/profile"
                class="menu-item"
                active-class="active"
                exact-active-class="active"
            >
                <i class="fa-regular fa-user"></i>
                <span>Thông tin cá nhân</span>
            </RouterLink>

            <RouterLink
                to="/profile/orders"
                class="menu-item"
                active-class="active"
            >
                <i class="fa-solid fa-box"></i>
                <span>Đơn hàng của tôi</span>
            </RouterLink>

            <RouterLink
                to="/profile/address"
                class="menu-item"
                active-class="active"
            >
                <i class="fa-solid fa-location-dot"></i>
                <span>Sổ địa chỉ</span>
            </RouterLink>

            <RouterLink
                to="/profile/wishlist"
                class="menu-item"
                active-class="active"
            >
                <i class="fa-regular fa-heart"></i>
                <span>Sản phẩm yêu thích</span>
            </RouterLink>

            <RouterLink
                to="/profile/vouchers"
                class="menu-item"
                active-class="active"
            >
                <i class="fa-solid fa-ticket"></i>
                <span>Voucher của tôi</span>
            </RouterLink>

            <RouterLink
                to="/profile/change-password"
                class="menu-item"
                active-class="active"
            >
                <i class="fa-solid fa-lock"></i>
                <span>Đổi mật khẩu</span>
            </RouterLink>

            <RouterLink
                to="/profile/notifications"
                class="menu-item"
                active-class="active"
            >
                <i class="fa-regular fa-bell"></i>
                <span>Thông báo</span>
            </RouterLink>

            <button
                class="logout-btn"
                @click="logout"
            >
                <i class="fa-solid fa-right-from-bracket"></i>

                Đăng xuất
            </button>

        </nav>

    </aside>

</template>

<script setup>

import { useRouter } from "vue-router";

const router = useRouter();

/*
|--------------------------------------------------------------------------
| Mock Data
|--------------------------------------------------------------------------
| Sau này sẽ lấy từ Pinia Auth Store
|--------------------------------------------------------------------------
*/

const user = {

    fullName: "Nguyễn Tấn Phúc",

    email: "nguyentanphuc@gmail.com",

    avatar: "https://i.pravatar.cc/200?img=12"

};

const logout = () => {

    const confirmLogout = confirm("Bạn có muốn đăng xuất không?");

    if (!confirmLogout) return;

    /*
    Sau này:
    authStore.logout()
    localStorage.removeItem("token")
    */

    router.push("/login");

};

</script>

<style scoped>

.profile-sidebar{

background:#fff;

border-radius:20px;

padding:28px;

box-shadow:0 10px 30px rgba(0,0,0,.06);

position:sticky;

top:100px;

}

.user-card{

text-align:center;

padding-bottom:28px;

border-bottom:1px solid #ececec;

margin-bottom:24px;

}

.avatar{

position:relative;

width:110px;

height:110px;

margin:auto;

margin-bottom:18px;

}

.avatar img{

width:100%;

height:100%;

border-radius:50%;

object-fit:cover;

border:4px solid #f5f5f5;

}

.edit-avatar{

position:absolute;

right:0;

bottom:0;

width:34px;

height:34px;

border:none;

border-radius:50%;

background:#ff3b30;

color:white;

cursor:pointer;

box-shadow:0 4px 12px rgba(0,0,0,.2);

transition:.3s;

}

.edit-avatar:hover{

transform:scale(1.08);

}

.user-card h3{

font-size:22px;

margin-bottom:8px;

font-weight:700;

}

.user-card p{

color:#777;

font-size:14px;

margin-bottom:16px;

word-break:break-word;

}

.member-badge{

display:inline-block;

padding:8px 18px;

background:#fff2eb;

color:#ff3b30;

font-size:13px;

font-weight:600;

border-radius:999px;

}

.sidebar-menu{

display:flex;

flex-direction:column;

gap:10px;

}

.menu-item{

display:flex;

align-items:center;

gap:14px;

padding:14px 18px;

text-decoration:none;

color:#333;

font-size:15px;

font-weight:500;

border-radius:12px;

transition:.25s;

}

.menu-item i{

width:22px;

font-size:18px;

text-align:center;

}

.menu-item:hover{

background:#fff5f5;

color:#ff3b30;

}

.menu-item.active{

background:#ff3b30;

color:white;

}

.logout-btn{

margin-top:20px;

height:48px;

border:none;

border-radius:12px;

background:#f5f5f5;

display:flex;

align-items:center;

justify-content:center;

gap:10px;

cursor:pointer;

font-size:15px;

font-weight:600;

transition:.3s;

}

.logout-btn:hover{

background:#ff3b30;

color:white;

}

@media(max-width:992px){

.profile-sidebar{

position:static;

}

}

@media(max-width:576px){

.profile-sidebar{

padding:20px;

}

.avatar{

width:90px;

height:90px;

}

.user-card h3{

font-size:20px;

}

.menu-item{

padding:12px 14px;

font-size:14px;

}

}

</style>