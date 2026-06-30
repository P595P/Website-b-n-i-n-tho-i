
import { defineStore } from "pinia";
import productService from "@/services/product.service";

export const useProductStore = defineStore("product", {

    state: () => ({

        products: [],

        loading: false

    }),

    getters: {

        totalProducts: state => state.products.length,

        getProductById: state => id =>
            state.products.find(item => item.id === id)

    },

    actions: {

        async fetchProducts() {

            this.loading = true;

            try {

                this.products = await productService.getProducts();

            } finally {

                this.loading = false;

            }

        },

        addProduct(product) {

            product.id = Date.now();

            this.products.unshift(structuredClone(product));

        },

        updateProduct(product) {

            const index = this.products.findIndex(

                item => item.id === product.id

            );

            if (index === -1) return;

            this.products[index] = structuredClone(product);

        },

        deleteProduct(id) {

            this.products = this.products.filter(

                item => item.id !== id

            );

        },

        addVariant(productId) {

            const product = this.products.find(

                item => item.id === productId

            );

            if (!product) return;

            product.variants.push({

                id: Date.now(),

                sku: "",

                ram: "",

                rom: "",

                color: "",

                price: 0,

                discountPrice: 0,

                quantity: 0

            });

        },

        updateVariant(productId, variant) {

            const product = this.products.find(

                item => item.id === productId

            );

            if (!product) return;

            const index = product.variants.findIndex(

                item => item.id === variant.id

            );

            if (index === -1) return;

            product.variants[index] = structuredClone(variant);

        },

        deleteVariant(productId, variantId) {

            const product = this.products.find(

                item => item.id === productId

            );

            if (!product) return;

            product.variants = product.variants.filter(

                item => item.id !== variantId

            );

        },

        cloneVariant(productId, variantId) {

            const product = this.products.find(

                item => item.id === productId

            );

            if (!product) return;

            const variant = product.variants.find(

                item => item.id === variantId

            );

            if (!variant) return;

            product.variants.push({

                ...structuredClone(variant),

                id: Date.now(),

                sku: variant.sku + "-COPY"

            });

        },

        generateSku(product, variant) {

            const name = product.name
                .replace(/\s+/g, "")
                .toUpperCase()
                .substring(0, 6);

            return `${name}-${variant.rom}-${variant.color}`
                .replace(/\s+/g, "-")
                .toUpperCase();

        }

    }

});

