
export default [
    {
        id: 1,
        name: "iPhone 16 Pro Max",
        slug: "iphone-16-pro-max",
        brandId: 1,
        categoryId: 1,
        shortDescription: "Flagship Apple 2025",
        description: "iPhone 16 Pro Max chính hãng VN/A.",
        thumbnail: "",
        images: [],
        status: "ACTIVE",
        variants: [
            {
                id: 101,
                sku: "IP16PM-256-BLK",
                ram: "8GB",
                rom: "256GB",
                color: "Titan Đen",
                price: 34990000,
                discountPrice: 33990000,
                quantity: 20
            },
            {
                id: 102,
                sku: "IP16PM-512-BLK",
                ram: "8GB",
                rom: "512GB",
                color: "Titan Đen",
                price: 39990000,
                discountPrice: 38990000,
                quantity: 12
            },
            {
                id: 103,
                sku: "IP16PM-256-WHT",
                ram: "8GB",
                rom: "256GB",
                color: "Titan Trắng",
                price: 34990000,
                discountPrice: 33990000,
                quantity: 10
            }
        ],
        specification: {
            cpu: "Apple A18 Pro",
            gpu: "Apple GPU",
            screen: "6.9 inch OLED 120Hz",
            battery: "4685mAh",
            charging: "45W",
            cameraRear: "48MP + 48MP + 12MP",
            cameraFront: "12MP",
            operatingSystem: "iOS 26",
            sim: "2 SIM (eSIM + Nano SIM)",
            warranty: "12 tháng"
        }
    },
    {
        id: 2,
        name: "Samsung Galaxy S25 Ultra",
        slug: "samsung-galaxy-s25-ultra",
        brandId: 2,
        categoryId: 1,
        shortDescription: "Flagship Samsung",
        description: "Galaxy S25 Ultra chính hãng.",
        thumbnail: "",
        images: [],
        status: "ACTIVE",
        variants: [
            {
                id: 201,
                sku: "S25U-256-BLK",
                ram: "12GB",
                rom: "256GB",
                color: "Đen",
                price: 30990000,
                discountPrice: 29990000,
                quantity: 15
            },
            {
                id: 202,
                sku: "S25U-512-GRY",
                ram: "12GB",
                rom: "512GB",
                color: "Xám",
                price: 35990000,
                discountPrice: 34990000,
                quantity: 8
            }
        ],
        specification: {
            cpu: "Snapdragon 8 Elite",
            gpu: "Adreno",
            screen: "6.9 inch AMOLED 120Hz",
            battery: "5000mAh",
            charging: "45W",
            cameraRear: "200MP",
            cameraFront: "12MP",
            operatingSystem: "Android 16",
            sim: "2 SIM",
            warranty: "12 tháng"
        }
    }
];
