import axiosClient from "./axiosClient";

export default {

    login(data) {
        return axiosClient.post("/auth/login", data);
    },

    register(data) {
        return axiosClient.post("/auth/register", data);
    },

    forgotPassword(email) {
        return axiosClient.post("/auth/forgot-password", {
            email
        });
    },

    verifyOTP(data) {
        return axiosClient.post("/auth/verify-otp", data);
    },

    resetPassword(data) {
        return axiosClient.post("/auth/reset-password", data);
    },

    refreshToken(refreshToken) {
        return axiosClient.post("/auth/refresh-token", {
            refreshToken
        });
    }

};