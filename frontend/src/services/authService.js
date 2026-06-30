export const login = async (email, password) => {

     console.log(data);

    /*
        Sau này:

        return axios.post("/api/auth/login",{
            email,
            password
        });

    */

  return new Promise((resolve)=>{

        setTimeout(()=>{

            resolve({
                success:true
            });

        },1500);

    });

    

}