<template>

<footer class="footer">

    <div class="container">

        <!-- Top -->

        <div class="footer-top">

            <!-- Logo -->

            <div class="footer-about">

                <img
                    src="@/assets/logo.png"
                    alt="Logo"
                    class="footer-logo"
                >

                <p>
                    Chuyên cung cấp điện thoại, laptop, tablet và phụ kiện
                    chính hãng với mức giá tốt nhất.
                </p>

                <div class="social">

                    <a href="#">
                        <i class="fa-brands fa-facebook-f"></i>
                    </a>

                    <a href="#">
                        <i class="fa-brands fa-youtube"></i>
                    </a>

                    <a href="#">
                        <i class="fa-brands fa-tiktok"></i>
                    </a>

                    <a href="#">
                        <i class="fa-brands fa-instagram"></i>
                    </a>

                </div>

            </div>

            <!-- Chính sách -->

            <div class="footer-column">

                <h3>Chính sách</h3>

                <a href="#">Chính sách bảo hành</a>

                <a href="#">Chính sách đổi trả</a>

                <a href="#">Chính sách vận chuyển</a>

                <a href="#">Điều khoản sử dụng</a>

            </div>

            <!-- Hỗ trợ -->

            <div class="footer-column">

                <h3>Hỗ trợ khách hàng</h3>

                <a href="#">Hướng dẫn mua hàng</a>

                <a href="#">Thanh toán</a>

                <a href="#">Tra cứu đơn hàng</a>

                <a href="#">Liên hệ</a>

            </div>

            <!-- Liên hệ -->

            <div class="footer-column">

                <h3>Liên hệ</h3>

                <p>Hotline: 1900 9999</p>

                <p>Email: support@store.vn</p>

                <p>TP. Hồ Chí Minh</p>

                <p>08:00 - 22:00</p>

            </div>

        </div>

        <!-- Payment -->

        <div class="payment">

            <h3>Phương thức thanh toán</h3>

            <div class="payment-list">

                <span>Visa</span>

                <span>MasterCard</span>

                <span>Momo</span>

                <span>ZaloPay</span>

                <span>VNPay</span>

                <span>COD</span>

            </div>

        </div>

        <!-- Bottom -->

        <div class="footer-bottom">

            © 2026 Tech Store.
            All rights reserved.

        </div>

    </div>

</footer>

</template>

<script setup>
</script>

<style scoped>

.footer{

margin-top:80px;

background:#111;

color:white;

padding-top:60px;

}

.footer-top{

display:grid;

grid-template-columns:2fr 1fr 1fr 1fr;

gap:50px;

padding-bottom:50px;

border-bottom:1px solid rgba(255,255,255,.1);

}

.footer-logo{

height:55px;

margin-bottom:20px;

}

.footer-about p{

color:#bbb;

line-height:1.8;

margin-bottom:25px;

}

.social{

display:flex;

gap:15px;

}

.social a{

width:42px;

height:42px;

display:flex;

align-items:center;

justify-content:center;

background:#222;

border-radius:50%;

color:white;

text-decoration:none;

transition:.3s;

}

.social a:hover{

background:#ff3b30;

}

.footer-column{

display:flex;

flex-direction:column;

gap:15px;

}

.footer-column h3{

margin-bottom:10px;

font-size:20px;

}

.footer-column a{

color:#bbb;

text-decoration:none;

transition:.3s;

}

.footer-column a:hover{

color:white;

padding-left:6px;

}

.footer-column p{

color:#bbb;

line-height:1.8;

}

.payment{

padding:40px 0;

}

.payment h3{

margin-bottom:20px;

}

.payment-list{

display:flex;

flex-wrap:wrap;

gap:15px;

}

.payment-list span{

padding:10px 20px;

background:#222;

border-radius:10px;

}

.footer-bottom{

padding:30px 0;

text-align:center;

color:#999;

border-top:1px solid rgba(255,255,255,.08);

}

@media(max-width:992px){

.footer-top{

grid-template-columns:repeat(2,1fr);

}

}

@media(max-width:600px){

.footer-top{

grid-template-columns:1fr;

}

.payment-list{

justify-content:center;

}

}

</style>