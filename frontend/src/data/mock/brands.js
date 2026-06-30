import appleBanner from "@/assets/banner/apple-banner.png";

import products from "./products";

export default [

    {
        id: 1,

        name: "Apple",

        banner: appleBanner,

        categories: [

            "iPhone",

            "iPad",

            "MacBook",

            "Apple Watch",

            "AirPods"

        ],

        products: products.filter(

            item => item.brand === "Apple"

        )

    }

];