import { Button } from '../ui/button' 
import { Clapperboard, ScanLine, Sun, Moon } from "lucide-react";

export const Header = () => {
  return (
    <header className="w-full h-16.25 px-5 flex items-center justify-between sm:px-8 lg:px-28">
        <div className="flex w-fit h-fit">
          <Button className="w-9.5 h-9.5 text-[white] bg-[#9F0712] mr-2 "><Clapperboard className='w-5.5! h-5.5!'/></Button>
          {/* <div className="w-9.5 h-9.5 rounded-[10px] p-2 flex justify-center items-center text-[white] bg-[#9F0712] mr-2"><Clapperboard/></div> */}
          <div className="flex justify-center items-center font-black text-2xl tracking-[-0.6px] text-[#0A0A0A]">Box
            <span className="text-[#171717] ml-1.25">Office</span>
          </div>
        </div>

        <div className="w-fit h-fit flex gap-1 sm:gap-4">
          <p className=' items-center text-sm leading-4.5 text-[#171717] hidden sm:flex'>Now showing</p>
          <Button variant="default" className='h-8 w-8 p-2 border-[black] text-[black] bg-[white]'><ScanLine /></Button>
          {/* <ScanLine className="h-8 w-8 border border-[black] rounded-[10px] p-2 text-[black]"/> */}
          <Button variant="default" className='flex h-8 w-8 p-2 border-[black] text-[black] bg-[white] dark:hidden'><Moon /></Button>
          {/* <Moon className="h-8 w-8 border border-[black] rounded-[10px] p-2 text-[black] dark:hidden"/> */}
          <Button variant="default" className='h-8 w-8 p-2 border-[black] text-[black] bg-[white] hidden dark:flex'><Sun /></Button>
          {/* <Sun className="h-8 w-8 border border-[black] rounded-[10px] p-2 text-[black] hidden dark:flex"/> */}
        </div>
        
      </header>
  )
}

