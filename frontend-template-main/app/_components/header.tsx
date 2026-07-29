import Image from "next/image"
import Link from "next/link"
import { NavigationMenu, NavigationMenuItem, NavigationMenuList, NavigationMenuLink } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { Typography } from "@/components/ui/typography"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Menu } from "lucide-react";
export default function Header() {

  return (
    <div>
      <div className="flex   flex-col bg-background">
        <nav className="flex items-center justify-between w-full px-4.5 py-4.5 md:px-8 lg:px-12">
          <div className="flex justify center">
            <Image
              src="/Img.png"
              alt="logo"
              width={96}
              height={40}
            />
          </div>
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href="#">
                  Home
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink href="#">
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink href="#">
                  Services
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink href="#">
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink className="flex flex-row items-center "
                  href="#"
                ><Search size={18} />
                  Search
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <div className="hidden lg:block">
            <Link href="/urls/login">
              <Button>
                Sign In / Sign Up
              </Button>
            </Link>
          </div>
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>

              <SheetContent >
                <div className="flex flex-col p-4 gap-6 mt-8">

                  <Link href="/">Home</Link>

                  <Link href="/">About</Link>

                  <Link href="/">Services</Link>

                  <Link href="/">Contact</Link>

                  <Link href="/urls/login">
                    <Button className=" w-90px max-w-full">
                      Sign In / Sign Up
                    </Button>
                  </Link>

                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
        <div className="flex
           flex-col
           lg:flex-row
           items-center
           justify-between
           gap-10 ">
          <div className="  w-full p-6 max-w-[710px] lg:p-20 md:p-10 ">
            <Typography
              as="h4">
              Welcome to Telemedix
            </Typography>
            <Typography
              as="h1"
              className="text-sidebar-accent-foreground text-3xl md:text-4xl lg:text-5xl ">
              Need to quickly consult with doctor to get prescription.
            </Typography>
            <Typography
              as="p"
              className="text-accent pt-4">
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus.
            </Typography>
            <div className="flex pt-10">
              <Button>
                Get Treated Now
              </Button>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <Image
              src="/Img2.png"
              alt="logo"
              width={608}
              height={556}
              className="w-full h-auto"
            />
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            src="/vector.png"
            alt="logo"
            width={1000}
            height={0}
            className="w-full max-w-[1000px] h-auto"
          />
        </div>
      </div>
    </div>


  )
}