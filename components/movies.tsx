import Image from "next/image";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { BackgroundGradient } from "./ui/background-gradient";
import LetterSwapForward from "./fancy/text/letter-swap-forward-anim";

export function Movies (){
  return (
    <div className="my-20 mx-10">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900 border border-white/10" >
        HERE ARE SOME OF THE BEST MOVIES
      </div>
      <div className="my-4">
        <p className="text-2xl text-white font-bold ">Let me give you summary of some of the best movies</p>
        <p className="text-2xl text-white font-bold ">here are some of the best movies that are out there</p>
        <div className=" flex">
          <div className="pt-5">
          <p className="text-xs text-white font-bold ">
          These are just the movies that have been on most 
          </p>
          <p className="text-xs text-white font-bold ">
          important for the plot of the entire marvel cinematic universe
          </p>
          <p className="text-xs text-white font-bold ">
          if you cover them quickly you'll be easily abel to understand MCU
          </p>
        </div>
        <div className="ml-50 -rotate-40">
          <Image src="/arrow.png" width={100} height={0} alt="Arrow image"></Image>
        </div>
        </div>
      </div>
      </div>
      <div className="ml-10">
        {/*right side card component*/}
        <div className="flex justify-between">
          <div></div>
          <div className="mr-90">
            <Card className="w-100 -rotate-12 border py-6 ">
            <div className="absolute inset-0 bg-black/30 rounded-xl" />
              <CardHeader>
                <div className="relative w-[350px] h-[280px]">
                  <Image src="https://i.pinimg.com/736x/11/00/67/1100676ff34dd4ab30801007d1f5d5b6.jpg" fill className="h-full w-full object-cover rounded-2xl" alt="irpnman-image"></Image>
                </div>
              </CardHeader>
              <CardContent className="flex justify-between">
                <div>
                  <CardTitle className="text-=black">Iron Man</CardTitle>
                  <CardDescription className="text-black">2008</CardDescription>
                </div>
                <div>
                  <button className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-300 border border-white/10">View summary</button>
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-black">Tony Stark transforms from a selfish weapons manufacturer into a hero who builds the Iron Man suit, marking the birth of the Marvel Cinematic Universe.</p>
              </CardFooter>
            </Card>
          </div>
        </div>
        {/*left side card component*/}
        <div className="flex justify-between">
          <div className="mr-90">
            <Card className="w-100 rotate-12 border py-6">
            <div className="absolute inset-0 bg-black/30 rounded-xl" />
              <CardHeader>
                <div className="relative w-[350px] h-[280px]">
                  <Image src="https://i.pinimg.com/1200x/0c/a4/61/0ca461b1f763e40ed41009cbc55311a6.jpg" fill className="h-full w-full object-cover rounded-2xl" alt="irpnman-image"></Image>
                </div>
              </CardHeader>
              <CardContent className="flex justify-between">
                <div>
                  <CardTitle className="text-black">The Avengers</CardTitle>
                  <CardDescription className="text-black">2012</CardDescription>
                </div>
                <div>
                  <button className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-300 border border-white/10">View summary</button>
                </div>
              </CardContent>
              <CardFooter className="text-black">
                <p>Earth’s mightiest heroes join forces for the first time to stop Loki and an alien invasion, officially forming the Avengers.</p>
              </CardFooter>
            </Card>
            <div></div>
          </div>
        </div>
        {/*right side card component*/}
        <div className="flex justify-between">
          <div></div>
          <div className="mr-90">
            <Card className="w-100 -rotate-12 border py-6">
            <div className="absolute inset-0 bg-black/30 rounded-xl" />
              <CardHeader>
                <div className="relative w-[350px] h-[280px]">
                  <Image src="https://i.pinimg.com/1200x/d0/d2/a5/d0d2a5365c6de34873d5ae340574a6f6.jpg" fill className="h-full w-full object-cover rounded-2xl" alt="irpnman-image"></Image>
                </div>
                <CardAction></CardAction>
              </CardHeader>
              <CardContent className="flex justify-between">
                <div>
                  <CardTitle className="text-black">Avengers: Infinity War</CardTitle>
                <CardDescription className="text-black">2018</CardDescription>
                </div>
                <div>
                  <button className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-300 border border-white/10">View summary</button>
                </div>
              </CardContent>
              <CardFooter className="text-black"  >
                <p>The Avengers face their deadliest foe yet, but their failure allows Thanos to execute his plan, leaving the universe in despair.</p>
              </CardFooter>
            </Card>
          </div>
        </div>
        {/*left side card component*/}
        <div className="flex justify-between">
          <div className="mr-90">
            <Card className="w-100 rotate-12 border py-6">
            <div className="absolute inset-0 bg-black/30 rounded-xl" />
              <CardHeader>
                <div className="relative w-[350px] h-[280px]">
                  <Image src="https://i.pinimg.com/1200x/01/3b/ad/013bad0fd4243ea3f39722520ae4755c.jpg" fill className="h-full w-full object-cover rounded-2xl" alt="irpnman-image"></Image>
                </div>
              </CardHeader>
              <CardContent className="flex justify-between">
                <div>
                  <CardTitle className="text-black">Avengers: Endgame</CardTitle>
                  <CardDescription className="text-black">2019</CardDescription>
                </div>
                <div>
                  <button className="inline-flex text-black items-center gap-2 px-3 py-1 rounded-full bg-amber-300 border border-white/10">View summary</button>
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-black">The Avengers undo the Snap through time travel, leading to a final showdown with Thanos, where Iron Man gives his life to restore balance.</p>
              </CardFooter>
            </Card>
          </div>
        </div>
        <div className="flex justify-center mt-20">
          <BackgroundGradient>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-700 border border-white/10 cursor-pointer">
              Click here for revising rest of the movies
            </div>
          </BackgroundGradient>
        </div>
      </div>
    </div>
  )
}