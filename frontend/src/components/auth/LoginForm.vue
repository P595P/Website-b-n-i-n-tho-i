<template>
    <div class="login-card">

        <h2>Đăng nhập</h2>

        <p class="subtitle">
            Chào mừng bạn quay trở lại!
        </p>

        <form @submit.prevent="handleLogin">

            <div class="form-group">

                <label>Email</label>

                <input
                    v-model="form.email"
                    type="email"
                    placeholder="Nhập email"
                >

            </div>

            <div class="form-group">

                <label>Mật khẩu</label>

                <div class="password-box">

                    <input
                        :type="showPassword ? 'text' : 'password'"
                        v-model="form.password"
                        placeholder="Nhập mật khẩu"
                    >

                    <button
                        type="button"
                        class="toggle-password"
                        @click="showPassword = !showPassword"
                    >
                        <i
                            class="fa-solid"
                            :class="showPassword ? 'fa-eye-slash' : 'fa-eye'"
                        ></i>
                    </button>

                </div>

            </div>

            <div class="login-options">

                <label class="remember">

                    <input
                        type="checkbox"
                        v-model="rememberMe"
                    >

                    Ghi nhớ đăng nhập

                </label>

                <RouterLink to="/forgot-password">
                    Quên mật khẩu?
                </RouterLink>

            </div>

            <button
                class="login-btn"
                :disabled="authStore.loading"
            >
                {{ authStore.loading ? "Đang đăng nhập..." : "Đăng nhập" }}
            </button>

        </form>

        <div class="divider">
            <span>Hoặc đăng nhập với</span>
        </div>

        <div class="social-login">

            <button
                class="google-btn"
                @click="loginGoogle"
            >
                <i class="fa-brands fa-google"></i>
                Google
            </button>

            <button
                class="facebook-btn"
                @click="loginFacebook"
            >
                <i class="fa-brands fa-facebook-f"></i>
                Facebook
            </button>

        </div>

        <p class="register-text">

            Chưa có tài khoản?

            <RouterLink to="/register">
                Đăng ký ngay
            </RouterLink>

        </p>

    </div>
</template>

<script setup>

import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const showPassword = ref(false);
const rememberMe = ref(false);

const form = reactive({

    email: "",
    password: ""

});

const handleLogin = async () => {

    if (!form.email || !form.password) {

        alert("Vui lòng nhập đầy đủ thông tin.");

        return;

    }

    try {

        await authStore.login({

            email: form.email,
            password: form.password

        });

        if (rememberMe.value) {

            localStorage.setItem("rememberEmail", form.email);

        }

        router.push("/");

    }

    catch (error) {

        alert(

            error.response?.data?.message ||

            "Email hoặc mật khẩu không đúng."

        );

    }

};

const loginGoogle = () => {

    /*
        Sprint OAuth
        window.location.href =
        "http://localhost:8080/oauth2/authorization/google";
    */

    alert("Google Login sẽ được kết nối ở Sprint OAuth.");

};

const loginFacebook = () => {

    /*
        Sprint OAuth
        window.location.href =
        "http://localhost:8080/oauth2/authorization/facebook";
    */

    alert("Facebook Login sẽ được kết nối ở Sprint OAuth.");

};

</script>

<style scoped>

.login-card{

max-width:460px;

margin:auto;

padding:40px;

background:#fff;

border-radius:20px;

box-shadow:0 10px 30px rgba(0,0,0,.08);

}

h2{

text-align:center;

font-size:32px;

margin-bottom:8px;

}

.subtitle{

text-align:center;

color:#777;

margin-bottom:30px;

}

.form-group{

display:flex;

flex-direction:column;

gap:10px;

margin-bottom:20px;

}

.form-group label{

font-weight:600;

}

.form-group input{

height:48px;

padding:0 14px;

border:1px solid #ddd;

border-radius:10px;

font-size:15px;

}

.password-box{

position:relative;

}

.password-box input{

width:100%;

padding-right:45px;

box-sizing:border-box;

}

.toggle-password{

position:absolute;

right:12px;

top:50%;

transform:translateY(-50%);

border:none;

background:none;

cursor:pointer;

color:#777;

}

.login-options{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:25px;

font-size:14px;

}

.remember{

display:flex;

align-items:center;

gap:6px;

}

.login-btn{

width:100%;

height:50px;

border:none;

border-radius:10px;

background:#ff3b30;

color:#fff;

font-size:16px;

font-weight:600;

cursor:pointer;

transition:.3s;

}

.login-btn:hover{

opacity:.9;

}

.login-btn:disabled{

opacity:.6;

cursor:not-allowed;

}

.divider{

display:flex;

align-items:center;

margin:30px 0;

color:#888;

font-size:14px;

}

.divider::before,
.divider::after{

content:"";

flex:1;

height:1px;

background:#ddd;

}

.divider span{

padding:0 15px;

}

.social-login{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:15px;

}

.social-login button{

height:46px;

border:none;

border-radius:10px;

cursor:pointer;

font-weight:600;

display:flex;

justify-content:center;

align-items:center;

gap:10px;

transition:.3s;

}

.google-btn{

background:#f5f5f5;

}

.facebook-btn{

background:#1877f2;

color:white;

}

.google-btn:hover,
.facebook-btn:hover{

transform:translateY(-2px);

}

.register-text{

margin-top:25px;

text-align:center;

font-size:15px;

}

.register-text a{

color:#ff3b30;

font-weight:600;

text-decoration:none;

}

@media(max-width:576px){

.login-card{

padding:25px;

}

.social-login{

grid-template-columns:1fr;

}

}

</style>