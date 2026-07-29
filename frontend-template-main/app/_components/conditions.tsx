import Image from "next/image"
import { Typography } from "@/components/ui/typography"
import { Card } from "@/components/ui/card"
import { categories, diseases } from "@/data/landing-conditions"
export default function Conditions() {
    return (
        <div>
            <div>
                <div className="bg-sidebar-accent grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 py-6">

                    <div className="flex items-center gap-3 w-full  sm:w-[280px]">
                        <Image
                            src="/Img3.png"
                            alt="logo"
                            width={56}
                            height={50}
                        />

                        <div className="mt-2">
                            <Typography as="p" className=" text-muted-foreground">
                                No Appointments
                            </Typography>
                            <Typography as="p" className="text-">
                                Quick Doctor Access
                            </Typography>
                        </div>

                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-[280px] px-4  ">
                        <Image
                            src="/healthcare.png"
                            alt="logo"
                            width={33.599998474121094}
                            height={33.599998474121094}
                        />
                        <div className="mt-2">
                            <Typography as="p" className=" text-muted-foreground">
                                Visit For
                            </Typography>
                            <Typography as="p" className="text- ">
                                150+ Conditions
                            </Typography>
                        </div>

                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-[280px]">
                        <Image
                            src="/img4.png"
                            alt="logo"
                            width={56}
                            height={56}
                        />
                        <div className="mt-2">
                            <Typography as="p" className=" text-muted-foreground">
                                Open 365
                            </Typography>
                            <Typography as="p" className="text- ">
                                Weekends & Holidays
                            </Typography>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-[280px]">
                        <Image
                            src="/img5.png"
                            alt="logo"
                            width={56}
                            height={56}
                        />
                        <div className="mt-2">
                            <Typography as="p" className=" text-muted-foreground">
                                Over 2 Million
                            </Typography>
                            <Typography as="p" className="text-">
                                Active Patients
                            </Typography>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col justify-center bg-white py-8 sm:py-10 md:py-12 lg:py-16">
                <div className="bg-white py-8 sm:py-10 md:py-12 lg:py-16">
                    <div className="max-w-5xl mx-auto px-4 text-center">
                        <Typography
                            as="h2"
                            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-"
                        >
                            Select a Condition to Start
                        </Typography>

                        <Typography
                            as="p"
                            className="
                         mt-4
                         mx-auto
                         max-w-xs
                         sm:max-w-md
                         md:max-w-xl
                         lg:max-w-2xl
                         text-sm
                         sm:text-base
                         leading-6
                         text-muted-foreground
                         text-"
                        >
                            Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi.
                            Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla,
                            mattis ligula consectetur, ultrices mauris.
                        </Typography>
                    </div>
                </div>

                <div className="flex flex-col justify-center items-center">
                    <div className="flex gap-1 overflow-x-auto  w-full max-w-[950px] h-[43px] hide-scrollbar">
                        {categories.map((category) => (
                            <Card key={category.name}
                                className="flex justify-center items-center bg-background min-w-[20px] h-[20px] text-[12px] shrink-0 px-4 py-2">
                                {category.name}
                            </Card>
                        ))}
                    </div>
                    <Card className="flex justify-center bg-background w-full max-w-5xl gap-1 mt-3 flex-wrap">
                        {diseases.map((disease) => (
                            <Card key={disease.name}
                                className=" flex justify-center items-center w-full sm:w-[220px] h-[40px] gap-3 md:gap-6">

                                <Typography as="p" className="text-">
                                    {disease.name}
                                </Typography>
                                <Typography as="p" className="text-">
                                    {disease.price}
                                </Typography>
                            </Card>
                        ))}


                    </Card>
                </div>

            </div>

        </div>

    )
}