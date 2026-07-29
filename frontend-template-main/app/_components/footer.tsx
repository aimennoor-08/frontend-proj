import Link from "next/link";
import Image from "next/image"
import { Typography } from "@/components/ui/typography";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
export default function Footer(){
    const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact Us", href: "/contact" },
];
const policies = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Refund Policy", href: "/refund-policy" },
];
    return(
      <div className="bg-chart-2">
        <div className=" flex flex-col gap-10 px-4 py-10 md:grid md:grid-cols-2 lg:flex lg:flex-row lg:justify-between lg:px-12">
         <Image
        src="/img.png"
        alt="Background"
        width={150}
      height={50}/>
      <div>
      <h3 className="mb-4 font-bold">Quick Links</h3>

      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.name}>
            <Link href={link.href}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div>
      <h3 className="mb-4 font-bold">Our Policies</h3>

      <ul className="space-y-2">
        {policies.map((policy) => (
          <li key={policy.name}>
            <Link href={policy.href}>
              {policy.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div>
        <Typography as="h4" className="text- h-[13px] mb-10 font-bold">
           Join Our Mailing List.
        </Typography>
        <Input
        type="email"
        placeholder="Email"
        className="bg-white mb-2 w-[345px]"/>
        <Button>
            subscribe
        </Button>
     </div>  

      </div>
      <div className="flex justify-center items-center py-4 bg-primary-foreground">
          <Typography as="p" className="text-primary text-[12px] lg:text-xl">
                Copyrights © 2025 Telemedix, All Rights Reserved.
            </Typography>
      </div>
      </div>
   
        
    )
}