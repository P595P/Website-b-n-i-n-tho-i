<template>

    <div class="register-card">

        <h2>Đăng ký tài khoản</h2>

        <form @submit.prevent="submit">

            <div class="form-group">

                <label>Họ và tên</label>

                <input
                    v-model="form.fullName"
                    type="text"
                    placeholder="Nhập họ và tên"
                >

            </div>

            <div class="form-group">

                <label>Email</label>

                <input
                    v-model="form.email"
                    type="email"
                    placeholder="Nhập email"
                >

            </div>

            <div class="form-group">

                <label>Số điện thoại</label>

                <input
                    v-model="form.phone"
                    type="text"
                    placeholder="Nhập số điện thoại"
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

                    <i
                        class="fa-solid"
                        :class="showPassword ? 'fa-eye-slash' : 'fa-eye'"
                        @click="showPassword = !showPassword"
                    ></i>

                </div>

            </div>

            <div class="form-group">

                <label>Xác nhận mật khẩu</label>

                <div class="password-box">

                    <input
                        :type="showConfirmPassword ? 'text' : 'password'"
                        v-model="form.confirmPassword"
                        placeholder="Nhập lại mật khẩu"
                    >

                    <i
                        class="fa-solid"
                        :class="showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'"
                        @click="showConfirmPassword = !showConfirmPassword"
                    ></i>

                </div>

            </div>

            <p
                v-if="error"
                class="error"
            >
                {{ error }}
            </p>

            <button
                type="submit"
                :disabled="loading"
            >

                {{ loading ? "Đang đăng ký..." : "Đăng ký" }}

            </button>

        </form>

        <p class="login-link">

            Đã có tài khoản?

            <RouterLink to="/login">

                Đăng nhập

            </RouterLink>

        </p>

    </div>

</template>

<script setup>

import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import * as authService from "@/services/authService";

const router = useRouter();

const loading = ref(false);

const error = ref("");

const showPassword = ref(false);

const showConfirmPassword = ref(false);

const form = reactive({

    fullName: "",

    email: "",

    phone: "",

    password: "",

    confirmPassword: ""

});

const submit = async () => {

    error.value = "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phoneRegex = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;

    if (!form.fullName.trim()) {

        error.value = "Vui lòng nhập họ và tên.";

        return;

    }

    if (!emailRegex.test(form.email)) {

        error.value = "Email không hợp lệ.";

        return;

    }

    if (!phoneRegex.test(form.phone)) {

        error.value = "Số điện thoại không hợp lệ.";

        return;

    }

    if (form.password.length < 8) {

        error.value = "Mật khẩu phải có ít nhất 8 ký tự.";

        return;

    }

    if (form.password !== form.confirmPassword) {

        error.value = "Mật khẩu xác nhận không khớp.";

        return;

    }

    try {

        loading.value = true;

        await authService.register(form);

        alert("Đăng ký thành công!");

        router.push("/login");

    }

    catch (e) {

        error.value = "Đăng ký thất bại. Vui lòng thử lại.";

    }

    finally {

        loading.value = false;

    }

}

</script>

<style scoped>

.register-card{

max-width:520px;

margin:auto;

background:white;

padding:40px;

border-radius:20px;

box-shadow:0 10px 35px rgba(0,0,0,.08);

}

.register-card h2{

font-size:34px;

font-weight:700;

text-align:center;

margin-bottom:35px;

}

.form-group{

display:flex;

flex-direction:column;

gap:10px;

margin-bottom:22px;

}

label{

font-weight:600;

font-size:15px;

}

input{

width:100%;

padding:14px 16px;

border:1px solid #ddd;

border-radius:10px;

font-size:15px;

outline:none;

transition:.3s;

box-sizing:border-box;

}

input:focus{

border-color:#ff3b30;

}

.password-box{

position:relative;

}

.password-box input{

padding-right:50px;

}

.password-box i{

position:absolute;

right:16px;

top:50%;

transform:translateY(-50%);

cursor:pointer;

color:#888;

font-size:16px;

}

.error{

background:#fff2f2;

border:1px solid #ffcaca;

color:#d93025;

padding:12px;

border-radius:10px;

margin-bottom:20px;

font-size:14px;

}

button{

width:100%;

height:52px;

border:none;

border-radius:10px;

background:#ff3b30;

color:white;

font-size:17px;

font-weight:700;

cursor:pointer;

transition:.3s;

}

button:hover:not(:disabled){

background:#e73327;

}

button:disabled{

opacity:.6;

cursor:not-allowed;

}

.login-link{

margin-top:28px;

text-align:center;

font-size:15px;

}

.login-link a{

color:#ff3b30;

font-weight:700;

text-decoration:none;

}

.login-link a:hover{

text-decoration:underline;

}

@media(max-width:576px){

.register-card{

padding:28px 20px;

border-radius:16px;

}

.register-card h2{

font-size:28px;

}

}

</style>