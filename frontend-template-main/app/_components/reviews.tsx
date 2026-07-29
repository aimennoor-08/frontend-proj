import Image from "next/image"
import {
    Card,
    CardTitle,
} from "@/components/ui/card"
import { Typography } from "@/components/ui/typography"

export default function Review() {
    const reviews = [
        {
            id: 1,
            name: "Markus Alina",
            r: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris.",
        },
        {
            id: 2,
            name: "Markus Alina",
            r: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris.",
        },
        {
            id: 3,
            name: "Markus Alina",
            r: "Lorem ipsum dolor sit amet consectetur adipiscing elit. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris.",
        },
    ]

    return (
        <div className="flex justify-center flex-col  pt-35 py-60 bg-white ">
            <div className="flex flex-col justify-center items-center gap-8 mt-10">
                <Typography as="h2" className="text-xl font-bold text- md:text-2xl lg:text-3xl">
                    Listen to what they say about us
                </Typography>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {reviews.map((review) => (
                        <Card
                            key={review.id}
                            className="w-[350px] min-h-[220px] p-5"
                        >

                            <div className="flex items-center gap-3">

                                <Image
                                    src="/Rectangle.png"
                                    alt="Profile"
                                    width={48}
                                    height={48}

                                />

                                <div>
                                    <CardTitle className="text-lg font-bold">
                                        {review.name}
                                    </CardTitle>

                                    <Image
                                        src="/star.png"
                                        alt="Rating"
                                        width={84}
                                        height={12}
                                        className="mt-2"
                                    />
                                </div>

                            </div>

                            {/* Review */}
                            <p className="mt-5 text-sm leading-6 text-gray-600">
                                {review.r}
                            </p>

                        </Card>
                    ))}

                </div>

            </div>
        </div>
    )
}