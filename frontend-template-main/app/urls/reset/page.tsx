"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import Image from "next/image";


export default function Resetpass() {
    return (
        <div className="flex justify-center items-center h-screen bg-secondary ">
            <Card className="flex flex-col justify-center items-center w-[466px] h-[399px]  ">
                <div className="h-[30px]">
                    <Image
                        src="/Img.png"
                        alt="logo"
                        width={96}
                        height={40}
                        className=""
                    />
                </div>
                <div>
                    <Typography
                        as="h3"
                        className=" text-h3  text-[24px] font-bold pt-8 "
                    >
                        Forgot Password
                    </Typography>
                    <Typography
                        as="p"
                        className="text-p w-[400px] text-accent  text-[14px]">
                        Enter your registered email and we will send you a link to reset your password.
                    </Typography>
                </div>
                <div className="pb-9 pt-8">
                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium"
                    >
                        Email
                    </label>
                    <Input
                        name="email"
                        placeholder="Email"
                        className="w-[402px]"
                    />
                </div>
                <div className="pb-6">
                    <Link href="/urls/verifyacc">
                    <Button className="w-[402px]">
                        submit
                    </Button>
                    </Link>
                </div>
                <div className="flex gap-2">
                    <Typography as="p" className="text-foreground text-[14px]">
                        Remember your password?
                    </Typography>
                    <Link
                        href="#"
                      className="text-primary-foreground text-[14px]"  
                    >
                       Sign in here
                    </Link>

                </div>




            </Card>
        </div>
    )
}