import { Typography } from "@/components/ui/typography"
import Image from "next/image"
import {
  Card,
  CardDescription,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
export default function Working() {
  const healthCards = [
    {
      image: "/img6.png",
      title: "Answer questions about your health",
      description: "Enter patient information and medical history as well as answer questions relating to your symptoms. This should only take about five or ten minutes.",
    },
    {
      image: "/img7.png",
      title: "Our providers will review your visith",
      description: "Our board-certified medical providers will create a custom treatment plan based on your condition and medical history. You can follow your treatment status with our consultation tracker any time after your visit has been submitted, this is located in your patient dashboard.",
    },
    {
      image: "/img8.png",
      title: "Get Rx delivered to your pharmacy or doorstep",
      description: "Pick up your prescription at your pharmacy of choice within 1-2 hours.  After you receive your treatment plan, connect with your pharmacy to see when they will have your Rx fulfilled. For some medications we offer home delivery options for your convenience.",
    },
  ]
  return (
    <div className=" flex flex-col h-full max-h-[1200px] p-10 md:p-20 h-[980px] lg:p-30 h-[980px] ">

      <Typography as="h1" className="text- text-lg md:text-xl lg:text-2xl">
        How it Works?
      </Typography>
      <Typography as="p" className="text- ">
        Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna.
      </Typography>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-6 mt-6 p-3 md:p-4 lg:p-6  ">
        {healthCards.map((card) => (
          <Card key={card.title}
            className="w-full overflow-hidden md:flex md:flex-col lg:h-[500px] "
          >
            <div className="flex justify-between p-4">
              <Image
                src={card.image}
                alt={card.title}
                width={40}
                height={10}
               className=" md:h-12 lg:w-16 lg:h-16"

              />
            </div>

            <div className="md:flex md:flex-col md:flex-1">
              <CardHeader>
                <Typography as="h3" className="w-full font-bold text- text-lg md:text-xl lg:text-2xl">
                  {card.title}
                </Typography>
                <Typography as="p" className="text-xs md:text-sm  lg:text-base  text- line-clamp-3 md:line-clamp-4 lg:line-clamp-none">
                  {card.description}
                </Typography>
              </CardHeader>

            
            </div>
            <CardContent>
                <Button className="w-full ">
                  Get Started Now
                </Button>
              </CardContent>

            <div>
            </div>
          </Card>

        ))}
      </div>
      <div className="mt-20 w-full lg:mt-60">
        <Image
          src={"/img9.png"}
          alt="logo"
          width={1200}
          height={320}
        />
      </div>
    </div>

  )
}