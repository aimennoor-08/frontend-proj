import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Typography } from "@/components/ui/typography"
export default function Consult(){
    return(
<div className="relative w-full h-[600px]">
  <Image
    src="/img10.png"
    alt="Background"
    fill
    className="object-cover"
    priority
  />

  <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-12 lg:px-20">
    <h2 className="text-xl md:text-3xl lg:text-5xl font-bold text-black max-w-xl">
      Find the best health care consultation on Telemedix
    </h2>

    <Button className="mt-6 w-fit">
      Learn More
    </Button>
  </div>
</div>
       
    )
}