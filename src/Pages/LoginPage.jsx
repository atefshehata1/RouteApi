import { Button, Input } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form"
import { LoginApi } from "../Services/AuthServices";
import { useContext, useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from 'react-hot-toast';
import { SchemaLogin } from "../Schema/SchemaLogin";
// import { AuthContext } from "../Contexts/AuthorContext";
import { UserContext } from "../Contexts/UserContext";


export default function LoginPage() {

  let {getUserData} = useContext(UserContext)

  const [isLoading, setIsLoading] = useState(false);
  const { register , handleSubmit, formState:{errors} } = useForm({
    // Initialize form with default values (optional but useful for controlled components)
    defaultValues:{
    email:"atef1@gmail.com",
    password:"Atef@123",
    },
      resolver: zodResolver(SchemaLogin)
   })
   
  // const { setIsLoggedIn } = useContext(AuthContext)
   const navigate = useNavigate()
   async function handleLogin(DataLogin) {
  let data;
  try {
    setIsLoading(true);

    data = await LoginApi(DataLogin);
    console.log(DataLogin);

  } catch (error) {
    toast.error(
      error?.data?.error || "There was an error during registration. Please try again."
    );
  } finally {
    setIsLoading(false);
  }


  if (data?.message === "success") {
    toast.success("Registration successful! Redirecting to login...");
    localStorage.setItem("token", data.token);
    //  setIsLoggedIn(true)
    useEffect
     getUserData()
     const pathName = location.pathname
    navigate(pathName == '/login' ? "/" : pathName );
  }
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-300 px-4">
      <form onSubmit={handleSubmit(handleLogin)} className="w-full max-w-md bg-white/10 backdrop-blur-lg text-white p-8 rounded-2xl shadow-xl">

        <div className="flex flex-col gap-5">
           <h1 className="text-2xl font-bold text-center">Welcome Back</h1>
          <p className="text-center text-sm text-white/80 mb-2">Sign in to continue your journey</p>

          {/* -------------inputs------------ */}
         

          <Input  {...register("email")}     variant="bordered" placeholder="you@example.com" type="email" />
          {errors.email && <p className="text-red-700 text-sm">{errors.email.message}</p>}

          <Input  {...register("password")}  variant="bordered" placeholder="Enter your password" type="password" />
            {errors.password && <p className="text-red-700 text-sm">{errors.password.message}</p>}

          <Button isLoading = {isLoading} type="submit" className="bg-gradient-to-r from-purple-700 to-pink-500 text-white font-semibold py-2 mt-2" variant="shadow">
          Login
          </Button>

          <p className="text-center mt-4 text-sm text-white/80"> 
           Don't have an account?
           <Link to={'/register'} className="underline cursor-pointer hover:text-white">Sign up here</Link>
          </p>
        </div>

      </form>
    </div>
  );
}
