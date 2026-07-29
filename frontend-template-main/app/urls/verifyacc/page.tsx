import { Card } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function App() {
    return (
        <div className="flex justify-center items-center h-screen ">
            <Card className="flex flex-col justify-center items-center w-[466px] h-[432px] bg-primary ">
                <div className="h-[70px]">
                    <Image
                        src="/Img.png"
                        alt="logo"
                        width={96}
                        height={40}
                        className=""
                    />
                </div>
                <div className="w-[350px] h-[35px] mr-13">
                    <Typography as="h3" className="font-bold text- text-[24px]">
                        Verify Account
                    </Typography>
                </div>
                <div className="w-[401px] h-[70px] ">
                    <Typography as="p" className="text- text-[14px]">
                        A code has been sent to your email.  Enter the verification code below to verify your identity.
                    </Typography>
                </div>
                <div className="flex gap-17 w-[400px] text-[12px] h-[20px] ">
                    <Typography as="p" className="text-muted-foreground">
                        Please enter the verification code below:
                    </Typography>
                    <Typography as="p">
                        2:03
                    </Typography>
                </div>
                <div className="flex justify-center items-center gap-8 h-[80px] ">
                    <Input
                        className="w-[40px] h-[40px] p-3" />
                    <Input
                        className="w-[40px] h-[40px]  p-3" />
                    <Input
                        className="w-[40px] h-[40px]  p-3" />
                    <Input
                        className="w-[40px] h-[40px] p-3" />
                    <Input
                        className="w-[40px] h-[40px] p-3" />
                    <Input
                        className="w-[40px] h-[40px] p-3" />
                </div>
                <div className="flex justify-between w-[400px] h-[30px]">
                    <Typography as="p" className="text- text-[14px] ">
                        Didn’t receive a code?
                    </Typography>
                    <Link
                        href="#"
                        className="text-primary-foreground text-[14px] font-bold"
                    >
                       resend code 
                    </Link>
                </div>
                <div className="w-[402px] h-[50px] ">
                <Button className="w-[402px]">
                    Submit
                </Button>
                </div>
                <div className="flex">
                    <Typography as="p" className="text-[14px]">
                        Don’t have an account?
                    </Typography>
                    <Link
                        href="#"
                        className="text-primary-foreground text-[14px] font-bold"
                    >
                       Sign up here
                    </Link>
                </div>
                
            </Card>

        </div>
    )
}