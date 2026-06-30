
import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";

import Home from "@/pages/Home.vue";
import ProductList from "@/pages/ProductList.vue";
import ProductDetail from "@/pages/ProductDetail.vue";

import Cart from "@/pages/Cart.vue";
import Checkout from "@/pages/Checkout.vue";

import Login from "@/pages/Login.vue";
import Register from "@/pages/Register.vue";

import ForgotPassword from "@/pages/ForgotPassword.vue";
import VerifyOTP from "@/pages/VerifyOTP.vue";
import ResetPassword from "@/pages/ResetPassword.vue";

import Profile from "@/pages/Profile.vue";

import AdminLayout from "@/layouts/AdminLayout.vue";

import AdminDashboard from "@/pages/admin/Dashboard.vue";
import Products from "@/pages/admin/Products.vue";
import Categories from "@/pages/admin/Categories.vue";
import Brands from "@/pages/admin/Brands.vue";
import Orders from "@/pages/admin/Orders.vue";
import Users from "@/pages/admin/Users.vue";
import Banners from "@/pages/admin/Banners.vue";
import Inventory from "@/pages/admin/Inventory.vue";
import Reviews from "@/pages/admin/Reviews.vue";
import Statistics from "@/pages/admin/Statistics.vue";
import Vouchers from "@/pages/admin/Vouchers.vue";
import Settings from "@/pages/admin/Settings.vue";

const router = createRouter({

    history: createWebHistory(),

    routes: [

        {
            path: "/",
            name: "home",
            component: Home
        },

        {
            path: "/products",
            name: "products",
            component: ProductList
        },

        {
            path: "/product/:id",
            name: "product-detail",
            component: ProductDetail,
            props: true
        },

        {
            path: "/cart",
            name: "cart",
            component: Cart,
            meta: {
                requiresAuth: true
            }
        },

        {
            path: "/checkout",
            name: "checkout",
            component: Checkout,
            meta: {
                requiresAuth: true
            }
        },

        {
            path: "/login",
            name: "login",
            component: Login,
            meta: {
                guestOnly: true
            }
        },

        {
            path: "/register",
            name: "register",
            component: Register,
            meta: {
                guestOnly: true
            }
        },

        {
            path: "/forgot-password",
            name: "forgot-password",
            component: ForgotPassword,
            meta: {
                guestOnly: true
            }
        },

        {
            path: "/verify-otp",
            name: "verify-otp",
            component: VerifyOTP,
            meta: {
                guestOnly: true
            }
        },

        {
            path: "/reset-password",
            name: "reset-password",
            component: ResetPassword,
            meta: {
                guestOnly: true
            }
        },

        {
            path: "/profile",
            name: "profile",
            component: Profile,
            meta: {
                requiresAuth: true
            }
        },

        {
            path: "/admin",
            component: AdminLayout,
            meta: {
                requiresAuth: true
            },
            children: [

                {
                    path: "",
                    name: "admin-dashboard",
                    component: AdminDashboard
                },

                {
                    path: "products",
                    name: "admin-products",
                    component: Products
                },

                {
                    path: "categories",
                    name: "admin-categories",
                    component: Categories
                },

                {
                    path: "brands",
                    name: "admin-brands",
                    component: Brands
                },

                {
                    path: "orders",
                    name: "admin-orders",
                    component: Orders
                },

                {
                    path: "users",
                    name: "admin-users",
                    component: Users
                },

                {
                    path: "banners",
                    name: "admin-banners",
                    component: Banners
                },

                {
                    path: "inventory",
                    name: "admin-inventory",
                    component: Inventory
                },

                {
                    path: "reviews",
                    name: "admin-reviews",
                    component: Reviews
                },

                {
                    path: "statistics",
                    name: "admin-statistics",
                    component: Statistics
                },

                {
                    path: "vouchers",
                    name: "admin-vouchers",
                    component: Vouchers
                },

                {
                    path: "settings",
                    name: "admin-settings",
                    component: Settings
                }

            ]
        },

        {
            path: "/:pathMatch(.*)*",
            redirect: "/"
        }

    ]

});

router.beforeEach((to, from, next) => {

    const authStore = useAuthStore();

    if (to.meta.requiresAuth && !authStore.isAuthenticated) {

        next({
            name: "login",
            query: {
                redirect: to.fullPath
            }
        });

        return;

    }

    if (to.meta.guestOnly && authStore.isAuthenticated) {

        next("/");

        return;

    }

    next();

});

export default router;

