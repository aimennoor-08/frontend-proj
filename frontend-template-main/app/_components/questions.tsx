import { Typography } from "@/components/ui/typography"
import Image from "next/image"
export default function Ques(){
    const questions = [
  "Can you handle my trademark if I do not live in Oklahoma?",
  "Can you handle my trademark if I do not live in Oklahoma?",
  "Can you handle my trademark if I do not live in Oklahoma?",
  "Can you handle my trademark if I do not live in Oklahoma?",
];
    return(
          <div className="flex justify-center bg-background w-full px-4 py-8 md:p-10 md:py-12 lg:px-12 lg:py-16" >
        <div className="flex  flex-col w-full max-w-5xl justify-center ">
         <Typography as="h2" className="text- font-bold mb-4 text-xl md:text-2xl lg:text-3xl">
            Frequently Asked Questions 
         </Typography>
         <div  className="w-full">
            <div className="flex justify-between ">
            <Typography as="h4" className=" font-bold text-base md:text-lg text-accent ">
              Can you handle my trademark if I do not live in Oklahoma?
            </Typography>
           <hr className="my-4 border-gray-300" />
            </div>
            <Typography as="p" className="text- text-sm lg:text-[16px] text-accent pt-2">
                YES! Since Trademark Prosecution is federal law, Founding Law Firm can step in and assist clients anywhere in the United States. In fact, I also help foreign companies file their applications!
            </Typography>
         </div>
         <Image
         src="/Line.png"
        alt="line"
        width={954.0000000000036}
        height={0}
        className="pt-7"/>
       {questions.map((question, index) => (
  <div key={index}>
    <div className="my-4 flex items-start justify-between gap-4">
      <Typography as="h4" className="w-full text-sm md:text-xl lg:text-xl text-accent font-bold">
        {question}
      </Typography>

      <Image
        src="/Minu.png"
        alt="Minus icon"
        width={24}
        height={24}
      />
    </div>

    <Image
      src="/Line.png"
      alt="line"
      width={954}
      height={1}
      className="mt-2"
    />
   
  </div>
))}
        
        </div>
          </div>
    )
}