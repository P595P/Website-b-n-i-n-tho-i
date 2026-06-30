<template>

    <section class="dashboard">

        <div class="welcome-card">

            <div>

                <h2>Xin chào, Nguyễn Tấn Phúc 👋</h2>

                <p>
                    Chúc bạn có một ngày mua sắm thật tuyệt!
                </p>

            </div>

            <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="User"
            >

        </div>

        <div class="stat-grid">

            <div
                class="stat-card"
                v-for="item in statistics"
                :key="item.title"
            >

                <i
                    :class="item.icon"
                    :style="{ color: item.color }"
                ></i>

                <h3>{{ item.value }}</h3>

                <p>{{ item.title }}</p>

            </div>

        </div>

        <div class="recent-orders">

            <div class="section-header">

                <h3>Đơn hàng gần đây</h3>

                <RouterLink to="/profile/orders">

                    Xem tất cả

                </RouterLink>

            </div>

            <table>

                <thead>

                    <tr>

                        <th>Mã đơn</th>

                        <th>Ngày</th>

                        <th>Tổng tiền</th>

                        <th>Trạng thái</th>

                    </tr>

                </thead>

                <tbody>

                    <tr
                        v-for="order in orders"
                        :key="order.id"
                    >

                        <td>#{{ order.id }}</td>

                        <td>{{ order.date }}</td>

                        <td>{{ order.total }}</td>

                        <td>

                            <span
                                class="status"
                                :class="order.statusClass"
                            >

                                {{ order.status }}

                            </span>

                        </td>

                    </tr>

                </tbody>

            </table>

        </div>

    </section>

</template>

<script setup>

const statistics = [

    {
        title: "Đơn hàng",
        value: 12,
        icon: "fa-solid fa-box",
        color: "#ff3b30"
    },

    {
        title: "Yêu thích",
        value: 18,
        icon: "fa-regular fa-heart",
        color: "#ff3b30"
    },

    {
        title: "Voucher",
        value: 5,
        icon: "fa-solid fa-ticket",
        color: "#ff9800"
    },

    {
        title: "Địa chỉ",
        value: 2,
        icon: "fa-solid fa-location-dot",
        color: "#2196f3"
    }

];

const orders = [

    {
        id: "DH1001",
        date: "28/06/2026",
        total: "29.990.000₫",
        status: "Đang giao",
        statusClass: "shipping"
    },

    {
        id: "DH1002",
        date: "24/06/2026",
        total: "3.990.000₫",
        status: "Hoàn thành",
        statusClass: "success"
    },

    {
        id: "DH1003",
        date: "20/06/2026",
        total: "18.990.000₫",
        status: "Chờ xác nhận",
        statusClass: "pending"
    }

];

</script>

<style scoped>

.dashboard{

display:flex;

flex-direction:column;

gap:30px;

}

.welcome-card{

background:linear-gradient(135deg,#ff3b30,#ff6b5d);

color:white;

padding:35px;

border-radius:20px;

display:flex;

justify-content:space-between;

align-items:center;

}

.welcome-card img{

width:90px;

}

.welcome-card h2{

font-size:30px;

margin-bottom:10px;

}

.stat-grid{

display:grid;

grid-template-columns:repeat(4,1fr);

gap:20px;

}

.stat-card{

background:white;

padding:25px;

border-radius:16px;

text-align:center;

box-shadow:0 6px 18px rgba(0,0,0,.06);

transition:.3s;

}

.stat-card:hover{

transform:translateY(-5px);

}

.stat-card i{

font-size:32px;

margin-bottom:15px;

}

.stat-card h3{

font-size:28px;

margin-bottom:8px;

}

.stat-card p{

color:#777;

}

.recent-orders{

background:white;

padding:30px;

border-radius:20px;

box-shadow:0 6px 18px rgba(0,0,0,.06);

}

.section-header{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:20px;

}

.section-header a{

text-decoration:none;

color:#ff3b30;

font-weight:600;

}

table{

width:100%;

border-collapse:collapse;

}

th,td{

padding:16px;

text-align:left;

border-bottom:1px solid #eee;

}

.status{

padding:6px 12px;

border-radius:999px;

font-size:13px;

font-weight:600;

}

.pending{

background:#fff7e6;

color:#fa8c16;

}

.shipping{

background:#e6f4ff;

color:#1677ff;

}

.success{

background:#f6ffed;

color:#52c41a;

}

@media(max-width:992px){

.stat-grid{

grid-template-columns:repeat(2,1fr);

}

table{

display:block;

overflow-x:auto;

}

}

@media(max-width:576px){

.welcome-card{

flex-direction:column;

text-align:center;

gap:20px;

}

.stat-grid{

grid-template-columns:1fr;

}

}

</style>