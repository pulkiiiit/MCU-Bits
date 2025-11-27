"use client"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Letter3DSwap from "./fancy/text/letter-3d-swap"
import Image from "next/image"
import AutoScroll from "embla-carousel-auto-scroll"
export function Characters (){
    return (
        <>
        <div className="my-20 mx-10">
            <Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-5xl text-white">CHARACTER</Letter3DSwap>
            <div className="relative overflow-visible mt-10">
                <Carousel plugins={[AutoScroll ({
                    speed : 4,
                    startDelay : 0,
                    stopOnInteraction : false, 
                    stopOnMouseEnter : true,
                })]} opts={{
            align: "start",
            loop: true,
            }}  className="relative overflow-visible">
                    <CarouselContent className="relative overflow-visible">
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/captainamerica.png" alt="Ironman" fill className="h-full w-full object-contain "></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-3xl pb-10 text-black">CAPTAIN AMERICA</Letter3DSwap>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/blackwidow.png" alt="Ironman" fill className="h-full w-full object-contain"></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-3xl pb-10 text-black">BlACK WIDOW</Letter3DSwap>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/ironman.png" alt="Ironman" fill className="h-full w-full object-contain"></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <p className="pb-10 text-3xl underline">IRON MAN</p>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/hulk.png" alt="Ironman" fill className="h-full w-full object-contain"></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <p className="pb-10 text-3xl underline">Hulk</p>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/thor.png" alt="Ironman" fill className="h-full w-full object-contain"></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <p className="pb-10 text-3xl underline">THOR</p>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/hawkeye.png" alt="Ironman" fill className="h-full w-full object-contain"></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <p className="pb-10 text-3xl underline">Hawkeye</p>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/spiderman.png" alt="Ironman" fill className="h-full w-full object-contain"></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <p className="pb-10 text-3xl underline">Spiderman</p>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/thanos.png" alt="Ironman" fill className="h-full w-full object-contain"></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <p className="pb-10 text-3xl underline">Thanos</p>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                        <CarouselItem className="basis-1/3">
                            <Card className="w-100 relative overflow-visible rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md shadow-lg ring-1 ring-white/10 dark:bg-white/10">
                                <CardContent>
                                <div className="flex justify-center relative w-[400px] h-[550px]">
                                    <Image src="/character-images/drdoom.png" alt="Ironman" fill className="h-full w-full object-contain"></Image>
                                </div>   
                                </CardContent>
                                <CardFooter className="flex justify-center">
                                    <p className="pb-10 text-3xl underline">DR Doom</p>
                                </CardFooter>
                            </Card>
                        </CarouselItem>
                    </CarouselContent>
                </Carousel>
            </div>
        </div>
        </>
    )
}