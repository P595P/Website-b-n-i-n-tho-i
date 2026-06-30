<template>

<div class="forgot-card">

    <h2>Quên mật khẩu</h2>

    <p class="description">

        Nhập email của bạn để nhận mã OTP đặt lại mật khẩu.

    </p>

    <form @submit.prevent="submit">

        <div class="form-group">

            <label>Email</label>

            <input
                v-model="email"
                type="email"
                placeholder="Nhập email"
            >

        </div>

        <p
            v-if="error"
            class="error"
        >
            {{ error }}
        </p>

        <button
            :disabled="loading"
        >

            {{ loading ? "Đang gửi..." : "Gửi mã OTP" }}

        </button>

    </form>

    <RouterLink
        class="back"
        to="/login"
    >

        ← Quay lại đăng nhập

    </RouterLink>

</div>

</template>

<script setup>

import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");

const loading = ref(false);

const error = ref("");

const submit = () => {

    error.value = "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email.value)){

        error.value="Email không hợp lệ.";

        return;

    }

    loading.value=true;

    setTimeout(()=>{

        loading.value=false;

        router.push("/verify-otp");

    },1500);

}

</script>

<style scoped>

.forgot-card{

max-width:480px;

margin:auto;

background:white;

padding:40px;

border-radius:20px;

box-shadow:0 10px 35px rgba(0,0,0,.08);

}

.forgot-card h2{

font-size:32px;

text-align:center;

margin-bottom:15px;

}

.description{

text-align:center;

color:#666;

margin-bottom:30px;

line-height:1.6;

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

input{

padding:14px;

border:1px solid #ddd;

border-radius:10px;

font-size:15px;

outline:none;

}

input:focus{

border-color:#ff3b30;

}

.error{

background:#fff2f2;

color:#d93025;

padding:12px;

border-radius:10px;

margin-bottom:20px;

}

button{

width:100%;

height:52px;

border:none;

border-radius:10px;

background:#ff3b30;

color:white;

font-size:16px;

font-weight:700;

cursor:pointer;

}

button:disabled{

opacity:.6;

cursor:not-allowed;

}

.back{

display:block;

margin-top:25px;

text-align:center;

text-decoration:none;

color:#ff3b30;

font-weight:600;

}

</style>