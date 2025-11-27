
import Link from "next/link";
import Image from "next/image";
import { Search, User } from "lucide-react";
import Letter3DSwap from "./fancy/text/letter-3d-swap";

export default function Header (){
    return (
        <>
            <header >
                <div className="flex justify-between items-center px-8 py-4 ">
                    <div>
                        <Image src= "/spiderman-header-img.jpg" alt="Spiderman-header-image" width={60} height={30} />
                            <Link href= "#"></Link>
                        </div>
                        <div className="flex justify-between items-center w-xl">
                        <div className="group relative flex flex-col items-center">
                            <Link href="#"><Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-2xl text-white">Home</Letter3DSwap></Link>
                        </div>
                        <div className="group relative flex flex-col items-center">
                            <Link href="#"><Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-2xl text-white">Movies</Letter3DSwap></Link>
                        </div>
                        <div className="group relative flex flex-col items-center">
                            <Link href="#"><Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-2xl text-white">Characters</Letter3DSwap></Link>
                        </div>
                        <div className="group relative flex flex-col items-center">
                            <Link href="#"><Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-2xl text-white">Timeline</Letter3DSwap></Link>
                        </div>
                        <div className="group relative flex flex-col items-center">
                            <Link href="#"><Letter3DSwap rotateDirection="top" mainClassName="flex justify-center text-2xl text-white">About</Letter3DSwap></Link>
                        </div>
                    </div>
                    <div className="flex items-center justify border-2 p-2 rounded-2xl">
                        <div className="pr-3 pl-3 "><input type="text" placeholder="Seach you favourite movie or Characters" className=" placeholder-white text-white w-72 whitespace-normal border-none focus:outline-none focus:ring-0"/></div>
                        <div className="p-1 text-white"><Search /></div>
                    </div>
                    <div className=" text-white border-3 border-slate-950 p-2 rounded-full"><User /></div>
                </div>
            </header>
        </>
    );
}