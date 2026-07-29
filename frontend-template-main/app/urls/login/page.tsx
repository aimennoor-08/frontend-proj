"use client";

import { useState } from "react";
import Link from "next/link";
import { z } from "zod";

import FormModified from "@/components/ui/form-modified";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import { Checkbox } from "@/components/ui/checkbox";
import { Layout } from "lucide-react";
import { Card } from "@/components/ui/card";
import Image from "next/image";


const loginSchema = z.object(
  {
    pass: z.string().min(5, "minimum 5 characters"),
    email: z.string().min(10, "plz enter correct email").email()
  }
)

export default function Loginpage() {
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin(data) {
    console.log(data);
    alert("login successfull")
  }
  return (
    <div className="flex justify-center items-center h-screen bg-secondary ">
      <Card className="py-6 w-[466px]">
        <div className="flex justify-center items-center">
          <Image
            src="/Img.png"
            alt="logo"
            width={96}
            height={40}
          />
        </div>

        <Typography
          as="h1"
          className="${raleway} text-h1 ml-6 mt-10 text-[30px] "
        >
          Login to Account
        </Typography>

        <Typography
          as="p"
          className="text-p w-[350px] text-accent ml-6 mt-2">
          Enter your email and password below to log into your account
        </Typography>

        <div className="px-6 mt-6">

          <FormModified
            schema={loginSchema}
            onSubmit={handleLogin}
          >
            {({ components }) => (
              <>
                <components.Input
                  name="email"
                  label="Email"
                  placeholder="enter Email"
                />

                <components.Field
                  name="pass"
                  label="Password"
                >
                  {(field) => (
                    <div className="relative">
                      <Input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Password"
                        className="pr-16"
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm  text-blue-500"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </Button>
                    </div>
                  )}
                </components.Field>

                <div className="flex justify-between items-center mt-5">

                  <div className="flex items-center gap-2">
                    <Checkbox id="remember" />

                    <Typography
                      as="p"
                      className="text-p text-accent">
                      Remember me
                    </Typography>
                  </div>

                  <Link
                    href="./reset"
                    className="text-sm text-destructive"
                  >
                    Forgot Password?
                  </Link>

                </div>

                <Button
                  type="submit"

                  className="w-full mt-2 h-[40px]"
                >
                  Login
                </Button>
              </>
            )}
          </FormModified>

        </div>
      </Card>
    </div>
  );
}
