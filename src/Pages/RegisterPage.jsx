import { Button, Input, Select, SelectItem } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form"
import { RegisterApi } from "../Services/AuthServices";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SchemaRegister } from "../Schema/SchemaReg";
import toast from 'react-hot-toast';


export default function RegisterPage() {
 
    // Register ----> 1.name  2.onChange  3.onblur  4.ref


  const [isLoading, setIsLoading] = useState(false);
  const { register , handleSubmit, formState:{errors} } = useForm({
    // Initialize form with default values (optional but useful for controlled components)
    defaultValues:{
    name: "Atef Shehata",
    email:"atef1@gmail.com",
    password:"Atef@123",
    rePassword:"Atef@123",
    dateOfBirth:"8-9-2004",
    gender:"male"
    },
      resolver: zodResolver(SchemaRegister)
   })

   const navigate = useNavigate()
   async function handleRegister(DataReg) {
  let data;
  try {
    setIsLoading(true);

    data = await RegisterApi(DataReg);
    console.log(DataReg);

  } catch (error) {
    toast.error(
      error?.data?.error || "There was an error during registration. Please try again."
    );
  } finally {
    setIsLoading(false);
  }

 
  if (data?.message === "success") {
    toast.success("Registration successful! Redirecting to login...");
    navigate("/login");
  }
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-300 px-4">
      <form onSubmit={handleSubmit(handleRegister)} className="w-full max-w-lg bg-white/10 backdrop-blur-lg text-white p-8 rounded-2xl shadow-xl">

        <div className="flex flex-col gap-5">
          <h1 className="text-3xl font-bold text-center mb-2">Join Us Today</h1>
          <p className="text-center text-sm text-white/80 mb-4">Create your account and start connecting</p>

          {/* -------------inputs------------ */}
          <Input   {...register("name")}     variant="bordered" placeholder="Enter your full name" />
          {errors.name && <p className="text-red-700 text-sm">{errors.name.message}</p>}

          <Input  {...register("email")}     variant="bordered" placeholder="you@example.com" type="email" />
          {errors.email && <p className="text-red-700 text-sm">{errors.email.message}</p>}

          <Input  {...register("password")}  variant="bordered" placeholder="Enter your password" type="password" />
            {errors.password && <p className="text-red-700 text-sm">{errors.password.message}</p>}

          <Input {...register("rePassword")} variant="bordered" placeholder="Confirm your password" type="password" />
            {errors.rePassword && <p className="text-red-700 text-sm">{errors.rePassword.message}</p>}

          <div className="flex gap-3">
            <Input  {...register("dateOfBirth")} label="Date of Birth" placeholder="DD-MM-YY" type="text" variant="bordered" className="w-1/2" />
              {errors.dateOfBirth && <p className="text-red-700 text-sm">{errors.dateOfBirth.message}</p>}

            <Select   {...register("gender")} label="male" variant="bordered" className="w-1/2">
              <SelectItem key="male">Male</SelectItem>
              <SelectItem key="female">Female</SelectItem>
            </Select>
              {errors.gender && <p className="text-red-700 text-sm">{errors.gender.message}</p>}
          </div>

          <Button isLoading = {isLoading} type="submit" className="bg-gradient-to-r from-purple-700 to-pink-500 text-white font-semibold py-2 mt-2" variant="shadow">
            Create Account
          </Button>

          <p className="text-center mt-4 text-sm text-white/80"> 
           Already have an account?  
           <Link to={'/login'} className="underline cursor-pointer hover:text-white">Sign in here</Link>
          </p>
        </div>

      </form>
    </div>
  );
}


