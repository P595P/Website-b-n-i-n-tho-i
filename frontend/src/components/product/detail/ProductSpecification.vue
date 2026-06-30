<template>

    <section class="specification">

        <div class="spec-header">

            <i class="fa-solid fa-microchip"></i>

            <h2>Thông số kỹ thuật</h2>

        </div>

        <table>

            <tbody>

                <tr
                    v-for="item in specifications"
                    :key="item.label"
                >
                    <td class="label">

                        {{ item.label }}

                    </td>

                    <td>

                        {{ item.value }}

                    </td>

                </tr>

            </tbody>

        </table>

    </section>

</template>

<script setup>

const specifications = [

    {
        label:"Màn hình",
        value:'6.9" Super Retina XDR OLED'
    },

    {
        label:"Chip",
        value:"Apple A18 Pro"
    },

    {
        label:"RAM",
        value:"8 GB"
    },

    {
        label:"Bộ nhớ",
        value:"256 GB"
    },

    {
        label:"Camera sau",
        value:"48MP + 48MP + 12MP"
    },

    {
        label:"Camera trước",
        value:"12MP"
    },

    {
        label:"Pin",
        value:"4676 mAh"
    },

    {
        label:"Sạc",
        value:"USB-C 35W"
    },

    {
        label:"Hệ điều hành",
        value:"iOS 26"
    },

    {
        label:"SIM",
        value:"2 Nano SIM / eSIM"
    },

    {
        label:"Kết nối",
        value:"5G, WiFi 7, Bluetooth 5.4"
    }

];

</script>

<style scoped>

.specification{

background:white;

padding:35px;

border-radius:20px;

box-shadow:0 5px 20px rgba(0,0,0,.06);

}

.spec-header{

display:flex;

align-items:center;

gap:12px;

margin-bottom:25px;

}

.spec-header i{

font-size:26px;

color:#ff3b30;

}

.spec-header h2{

font-size:30px;

font-weight:700;

}

table{

width:100%;

border-collapse:collapse;

}

tr{

border-bottom:1px solid #eee;

}

tr:last-child{

border:none;

}

td{

padding:18px;

font-size:16px;

}

.label{

width:220px;

font-weight:600;

background:#fafafa;

}

@media(max-width:768px){

td{

display:block;

width:100%;

}

.label{

background:none;

padding-bottom:5px;

}

}

</style>