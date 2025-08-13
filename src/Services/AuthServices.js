import axios from 'axios'
const baseUrl = "https://linked-posts.routemisr.com/"

  export  async function  RegisterApi(DataReg) {
    try {
        const { data }  = await axios.post(  baseUrl + "users/signup" , DataReg )
        return  data
    } catch (error) {
        return error.response? error.response.data.error : error.message
    }
   
}

  export  async function  LoginApi(DataLogin) {
    try {
        const { data }  = await axios.post(  baseUrl + "users/signin" , DataLogin )
        return  data
    } catch (error) {
        return error.response? error.response.data.error : error.message
    }
   
}
