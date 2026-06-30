import { defineStore } from "pinia";
import authService from "@/services/auth.service";

export const useAuthStore = defineStore("auth", {

    state: () => ({

        user: null,

        accessToken: localStorage.getItem("accessToken") || "",

        refreshToken: localStorage.getItem("refreshToken") || "",

        loading: false

    }),

    getters: {

        isAuthenticated: (state) => !!state.accessToken

    },

    actions: {

        async login(data) {

            this.loading = true;

            try {

                const response = await authService.login(data);

                this.user = response.user;

                this.accessToken = response.accessToken;

                this.refreshToken = response.refreshToken;

                localStorage.setItem(
                    "accessToken",
                    response.accessToken
                );

                localStorage.setItem(
                    "refreshToken",
                    response.refreshToken
                );

                return response;

            } finally {

                this.loading = false;

            }

        },

        logout() {

            this.user = null;

            this.accessToken = "";

            this.refreshToken = "";

            localStorage.removeItem("accessToken");

            localStorage.removeItem("refreshToken");

        }

    }

});