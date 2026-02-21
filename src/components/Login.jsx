import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import authService from "../appwrite/auth";
import { Button, Input, Logo } from "./index";
import { login as authLogin } from "../store/AuthSlice";
import { useForm } from "react-hook-form";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();

  //      handleSubmit is a function provided by react-hook-form that:

  // ✅ Validates the form
  // ✅ Collects form data
  // ✅ Prevents default form reload
  // ✅ Passes the data to your function

  const login = async (data) => {
    setError("");
    try {
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) dispatch(authLogin(userData));
        navigate("/");
      }
    } catch (error) {
      setError(error.message);
    }
  };
  return (
    <div className="flex-item items-center justify-center w-full">
      <div className="mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10">
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            <Logo width="100%" />
          </span>
        </div>
        <h1 className="text-center text-2xl font-bold leading-tight">
          Sign in to your account
        </h1>
        <p className="mt-2 text-center texxt-base text-black/10">
          Don&apos;t have any account?&nbsp;
          <Link
            to={"/signup"}
            className="ont-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign up
          </Link>
        </p>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-5">
            <Input
              label="email:"
              placeholder="Enter your email"
              type="email"
              {...register("email", {
                required: "true",
                validate: {
                  matchPattern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
.test(
                      value,
                    ) || "email address must be valid adress",
                },
              })}
            />
            <Input
             label="password" 
             type="password" 
             placeholder="Enter your password"
             {...register("password",{
                required:"true"
             })}
             />
             <Button
             type="submit"
             className="w-full"
             >Sign in</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
