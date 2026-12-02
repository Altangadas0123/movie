import { Clapperboard, ScanLine, Sun, Moon } from "lucide-react";

export const Header = () => {
  return (
    <header className="w-full h-16.25 px-5 flex items-center justify-between sm:px-8 lg:px-28">
        <div className="flex w-fit h-fit">
          <div className="w-9.5 h-9.5 rounded-[10px] p-2 flex justify-center items-center text-[white] bg-[#9F0712] mr-2"><Clapperboard/></div>
          <div className="flex justify-center items-center font-black text-2xl tracking-[-0.6px] text-[#0A0A0A]">Box
            <span className="text-[#171717] ml-1.25">Office</span>
          </div>
        </div>

        <div className="w-fit h-fit flex gap-1">
          <ScanLine className="h-8 w-8 border border-[black] rounded-[10px] p-2 text-[black]"/>
          <Moon className="h-8 w-8 border border-[black] rounded-[10px] p-2 text-[black] dark:hidden"/>
          <Sun className="h-8 w-8 border border-[black] rounded-[10px] p-2 text-[black] hidden dark:flex"/>
        </div>
        
      </header>
  )
}
