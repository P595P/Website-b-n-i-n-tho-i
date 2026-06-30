import axios from "axios";

const axiosClient = axios.create({

    baseURL: "http://localhost:8080/api",

    timeout: 10000,

    headers:{

        "Content-Type":"application/json"

    }

});

/*
|--------------------------------------------------------------------------
| Request Interceptor
|--------------------------------------------------------------------------
| Sau này sẽ tự động gắn JWT Token
|--------------------------------------------------------------------------
*/

axiosClient.interceptors.request.use(

    config=>{

        const token = localStorage.getItem("accessToken");

        if(token){

            config.headers.Authorization = `Bearer ${token}`;

        }

        return config;

    },

    error=>Promise.reject(error)

);

/*
|--------------------------------------------------------------------------
| Response Interceptor
|--------------------------------------------------------------------------
*/

axiosClient.interceptors.response.use(

    response=>response,

    error=>{

        if(error.response?.status===401){

            console.log("Unauthorized");

        }

        return Promise.reject(error);

    }

);

export default axiosClient;