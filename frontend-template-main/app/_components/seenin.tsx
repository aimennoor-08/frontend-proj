import { Typography } from "@/components/ui/typography"
import Image from "next/image"
export default function Seenin(){
    return(
         <div className="bg-white h-[400px]  pt-35 ">
        <div className="flex flex-col justify center items-center ">
           <Typography as="h2" className=" text-xl text- font-bold">
            As Seen In
           </Typography>
           <div className="flex justify-center items-center">
           <Typography as="p" className="text- w-full p-3 text-center">
            Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla.
           </Typography>
           </div>
           <Image 
                src="/img11.png"
                alt="Background" 
                width={1360}
                height={56}
                className="pt-10"
                />       
        </div>
        </div>
    )
}