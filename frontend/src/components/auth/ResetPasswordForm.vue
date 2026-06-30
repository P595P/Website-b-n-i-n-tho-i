<template>

<div class="reset-card">

    <h2>Đặt lại mật khẩu</h2>

    <p class="description">

        Nhập mật khẩu mới cho tài khoản của bạn.

    </p>

    <form @submit.prevent="submit">

        <div class="form-group">

            <label>Mật khẩu mới</label>

            <div class="password-box">

                <input
                    :type="showPassword ? 'text' : 'password'"
                    v-model="password"
                    placeholder="Nhập mật khẩu mới"
                >

                <i
                    class="fa-solid"
                    :class="showPassword ? 'fa-eye-slash' : 'fa-eye'"
                    @click="showPassword=!showPassword"
                ></i>

            </div>

        </div>

        <div class="form-group">

            <label>Xác nhận mật khẩu</label>

            <div class="password-box">

                <input
                    :type="showConfirm ? 'text' : 'password'"
                    v-model="confirmPassword"
                    placeholder="Nhập lại mật khẩu"
                >

                <i
                    class="fa-solid"
                    :class="showConfirm ? 'fa-eye-slash' : 'fa-eye'"
                    @click="showConfirm=!showConfirm"
                ></i>

            </div>

        </div>

        <div class="strength">

            <div
                class="bar"
                :class="strengthClass"
            ></div>

            <small>{{ strengthText }}</small>

        </div>

        <p
            class="error"
            v-if="error"
        >

            {{ error }}

        </p>

        <button
            :disabled="loading"
        >

            {{ loading ? "Đang cập nhật..." : "Đổi mật khẩu" }}

        </button>

    </form>

</div>

</template>

<script setup>

import { ref,computed } from "vue";
import { useRouter } from "vue-router";

const router=useRouter();

const password=ref("");

const confirmPassword=ref("");

const showPassword=ref(false);

const showConfirm=ref(false);

const error=ref("");

const loading=ref(false);

const strength=computed(()=>{

    let score=0;

    if(password.value.length>=8) score++;

    if(/[A-Z]/.test(password.value)) score++;

    if(/[0-9]/.test(password.value)) score++;

    if(/[^A-Za-z0-9]/.test(password.value)) score++;

    return score;

});

const strengthText=computed(()=>{

    if(strength.value<=1) return "Yếu";

    if(strength.value<=3) return "Trung bình";

    return "Mạnh";

});

const strengthClass=computed(()=>{

    if(strength.value<=1) return "weak";

    if(strength.value<=3) return "medium";

    return "strong";

});

const submit=()=>{

    error.value="";

    if(password.value.length<8){

        error.value="Mật khẩu phải có ít nhất 8 ký tự.";

        return;

    }

    if(password.value!==confirmPassword.value){

        error.value="Mật khẩu xác nhận không khớp.";

        return;

    }

    loading.value=true;

    setTimeout(()=>{

        loading.value=false;

        alert("Đổi mật khẩu thành công.");

        router.push("/login");

    },1500);

}

</script>

<style scoped>

.reset-card{

max-width:520px;

margin:auto;

padding:40px;

background:white;

border-radius:20px;

box-shadow:0 10px 30px rgba(0,0,0,.08);

}

h2{

text-align:center;

font-size:32px;

margin-bottom:12px;

}

.description{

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

.password-box{

position:relative;

}

.password-box input{

width:100%;

padding:14px 45px 14px 14px;

border:1px solid #ddd;

border-radius:10px;

box-sizing:border-box;

}

.password-box i{

position:absolute;

right:15px;

top:50%;

transform:translateY(-50%);

cursor:pointer;

color:#777;

}

.strength{

margin-bottom:20px;

}

.bar{

height:8px;

border-radius:999px;

margin-bottom:8px;

background:#ddd;

}

.bar.weak{

background:#ff4d4f;

width:30%;

}

.bar.medium{

background:#faad14;

width:65%;

}

.bar.strong{

background:#52c41a;

width:100%;

}

.error{

background:#fff2f2;

padding:12px;

border-radius:10px;

color:#d93025;

margin-bottom:20px;

}

button{

width:100%;

height:52px;

background:#ff3b30;

color:white;

border:none;

border-radius:10px;

font-size:16px;

font-weight:700;

cursor:pointer;

}

button:disabled{

opacity:.6;

cursor:not-allowed;

}

</style>