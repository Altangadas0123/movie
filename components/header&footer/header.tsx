"use client"

import Link from 'next/link';
import { Button } from '../ui/button' 
import { Clapperboard, ScanLine, Sun, Moon } from "lucide-react";

export const Header = () => {
  return (
    <header className="w-full h-16.25 px-5 flex items-center justify-between sm:px-8 lg:px-28 dark:bg-[#0A0A0A]">
        <div className="flex w-fit h-fit">
          <Link href="/">
            <Button className="w-9.5 h-9.5 text-[white] bg-[#9F0712] mr-2 "><Clapperboard className='w-5.5! h-5.5!'/></Button>
          </Link>
          <div className="flex justify-center items-center font-black text-2xl tracking-[-0.6px] text-[#0A0A0A] dark:text-[#E7E5E4]">Box
            <span className="text-[#171717] ml-1.25 dark:text-[#E7E5E4]">Office</span>
          </div>
        </div>

        <div className="w-fit h-fit flex gap-1 sm:gap-4">
          <p className=' items-center text-sm leading-4.5 text-[#171717] hidden sm:flex dark:text-[#E7E5E4]'>Now showing</p>
          
          <Link href="/scan">
            <Button variant="default" className='h-8 w-8 p-2 bg-[] text-[black] dark:text-[white]'><ScanLine /></Button>
          </Link>
          

          <Button variant="default" className='flex h-8 w-8 p-2 text-[black] bg-[white] dark:text-[white] dark:hidden'><Moon /></Button>
        
          <Button variant="default" className='h-8 w-8 p-2 hidden bg-[] text-[white] dark:flex'><Sun /></Button>
          
        </div>
        
      </header>
  )
}

