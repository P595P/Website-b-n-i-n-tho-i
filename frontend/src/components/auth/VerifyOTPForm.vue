<template>

    <div class="otp-card">

        <h2>Xác thực OTP</h2>

        <p class="description">

            Nhập mã gồm 6 số đã được gửi đến email của bạn.

        </p>

        <div class="otp-inputs">

            <input
                v-for="(digit,index) in otp"
                :key="index"
                :ref="el => inputRefs[index] = el"
                v-model="otp[index]"
                maxlength="1"
                type="text"
                @input="handleInput(index)"
                @keydown.backspace="handleBackspace(index)"
                @paste="handlePaste"
            >

        </div>

        <div class="countdown">

            <span v-if="timeLeft">

                Gửi lại sau {{ formatTime }}

            </span>

            <button
                v-else
                @click="resendOTP"
            >

                Gửi lại OTP

            </button>

        </div>

        <button
            class="verify-btn"
            @click="verifyOTP"
        >

            Xác nhận

        </button>

    </div>

</template>

<script setup>

import { ref,onMounted,onUnmounted,computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const otp = ref(["","","","","",""]);

const inputRefs = [];

const timeLeft = ref(60);

let timer = null;

const formatTime = computed(()=>{

    const minute = Math.floor(timeLeft.value/60);

    const second = timeLeft.value%60;

    return `${minute}:${second.toString().padStart(2,"0")}`;

});

const startCountdown=()=>{

    timer=setInterval(()=>{

        if(timeLeft.value>0){

            timeLeft.value--;

        }

        else{

            clearInterval(timer);

        }

    },1000);

};

const handleInput=(index)=>{

    if(otp.value[index] && index<5){

        inputRefs[index+1]?.focus();

    }

};

const handleBackspace=(index)=>{

    if(!otp.value[index] && index>0){

        inputRefs[index-1]?.focus();

    }

};

const handlePaste=(event)=>{

    event.preventDefault();

    const value=event.clipboardData.getData("text").replace(/\D/g,"");

    value.split("").slice(0,6).forEach((item,index)=>{

        otp.value[index]=item;

    });

};

const resendOTP=()=>{

    otp.value=["","","","","",""];

    timeLeft.value=60;

    startCountdown();

    alert("OTP đã được gửi lại.");

};

const verifyOTP=()=>{

    const code=otp.value.join("");

    if(code.length<6){

        alert("Vui lòng nhập đủ OTP.");

        return;

    }

    router.push("/reset-password");

};

onMounted(()=>{

    startCountdown();

    inputRefs[0]?.focus();

});

onUnmounted(()=>{

    clearInterval(timer);

});

</script>

<style scoped>

.otp-card{

max-width:500px;

margin:auto;

background:#fff;

padding:45px;

border-radius:20px;

box-shadow:0 10px 30px rgba(0,0,0,.08);

text-align:center;

}

h2{

font-size:32px;

margin-bottom:15px;

}

.description{

color:#777;

margin-bottom:35px;

}

.otp-inputs{

display:flex;

justify-content:center;

gap:12px;

margin-bottom:30px;

}

.otp-inputs input{

width:55px;

height:60px;

border:1px solid #ddd;

border-radius:12px;

text-align:center;

font-size:24px;

font-weight:bold;

outline:none;

transition:.3s;

}

.otp-inputs input:focus{

border-color:#ff3b30;

}

.countdown{

margin-bottom:25px;

}

.countdown span{

color:#777;

}

.countdown button{

background:none;

border:none;

color:#ff3b30;

font-weight:700;

cursor:pointer;

}

.verify-btn{

width:100%;

height:52px;

border:none;

background:#ff3b30;

color:white;

border-radius:12px;

font-size:16px;

font-weight:700;

cursor:pointer;

}

@media(max-width:576px){

.otp-card{

padding:30px 20px;

}

.otp-inputs{

gap:8px;

}

.otp-inputs input{

width:45px;

height:50px;

font-size:20px;

}

}

</style>