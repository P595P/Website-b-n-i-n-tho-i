import authApi from "@/api/auth.api";

export default {

    async login(data) {
        const response = await authApi.login(data);
        return response.data;
    },

    async register(data) {
        const response = await authApi.register(data);
        return response.data;
    },

    async forgotPassword(email) {
        const response = await authApi.forgotPassword(email);
        return response.data;
    },

    async verifyOTP(data) {
        const response = await authApi.verifyOTP(data);
        return response.data;
    },

    async resetPassword(data) {
        const response = await authApi.resetPassword(data);
        return response.data;
    }

};