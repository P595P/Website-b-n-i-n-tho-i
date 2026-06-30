```vue
<template>

    <header class="admin-header">

        <div class="header-left">

            <h2>Dashboard</h2>

        </div>

        <div class="header-right">

            <button class="icon-btn">

                <i class="fa-regular fa-bell"></i>

                <span class="badge">3</span>

            </button>

            <button class="icon-btn">

                <i class="fa-regular fa-envelope"></i>

                <span class="badge">5</span>

            </button>

            <div class="admin-user">

                <img
                    src="https://i.pravatar.cc/100?img=12"
                    alt="Admin"
                >

                <div>

                    <h4>Administrator</h4>

                    <span>Super Admin</span>

                </div>

            </div>

        </div>

    </header>

</template>

<script setup>

</script>

<style scoped>

.admin-header{

height:72px;

background:white;

display:flex;

justify-content:space-between;

align-items:center;

padding:0 30px;

box-shadow:0 2px 10px rgba(0,0,0,.05);

}

.header-left h2{

font-size:24px;

font-weight:700;

}

.header-right{

display:flex;

align-items:center;

gap:20px;

}

.icon-btn{

position:relative;

width:42px;

height:42px;

border:none;

border-radius:50%;

background:#f5f5f5;

cursor:pointer;

font-size:18px;

transition:.3s;

}

.icon-btn:hover{

background:#ececec;

}

.badge{

position:absolute;

top:-4px;

right:-2px;

width:18px;

height:18px;

background:#ff3b30;

color:white;

font-size:11px;

border-radius:50%;

display:flex;

justify-content:center;

align-items:center;

}

.admin-user{

display:flex;

align-items:center;

gap:12px;

}

.admin-user img{

width:44px;

height:44px;

border-radius:50%;

object-fit:cover;

}

.admin-user h4{

font-size:15px;

margin:0;

}

.admin-user span{

font-size:13px;

color:#777;

}

@media(max-width:768px){

.admin-header{

padding:0 15px;

}

.header-left h2{

font-size:20px;

}

.admin-user div{

display:none;

}

}

</style>
```
