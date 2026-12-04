import { Button } from '../ui/button' 
import { Star } from "lucide-react";
import { getNowPlayingMovies } from '@/lib/tmdb';




export const HeroSection = ({hero}) => {

  // const movie = await getFirstBackdropUrl();


  return (
    // <div style={{backgroundImage: `url(${movie})`}} className='relative overflow-hidden w-full h-fit z-[-2] bg-cover bg-center bg-no-repeat px-6 pb-12 pt-14 border-[white] sm:rounded-[22px] sm:px-12 sm:pt-31 sm:pb-16 lg:w-7xl'>
      <div className='relative overflow-hidden w-full h-fit z-[-2] bg-cover bg-center bg-no-repeat px-6 pb-12 pt-14 border-[white] sm:rounded-[22px] sm:px-12 sm:pt-31 sm:pb-16 lg:w-7xl'>
      <div className='w-full h-full z-[-1] absolute inset-0 bg-linear-to-b from-neutral-950/0 via-neutral-950/0 to-neutral-950/95 '></div>
      <div className='w-full h-full z-[-1] absolute inset-0 bg-linear-to-b from-neutral-950 via-neutral-950/70 to-neutral-950/0 '></div>

      <div className="flex items-center font-semibold text-xs leading-4 tracking-[1.2px] text-[#F5F5F4] mb-6">
        <span className="w-8 h-0.5 bg-[white] mr-2"></span>
        FEATURED SCREENING
      </div>

      <h1 className="font-black text-5xl tracking-[-2.4px] text-[white] mb-5 sm:text-7xl ">title</h1>

      <div className="flex gap-3 items-center mb-5">

        <Star className="w-3.75 h-3.75 text-[white]"/>
        <span className="w-4.75 h-4.5 font-semibold text-sm leading-4.5 text-[white]">7.5</span>
        <span className="w-1 h-4.5 text-sm leading-4.5 text-[#52525C]">|</span>
        <span className="text-sm leading-4.5 text-[#D4D4D8]">Horror · Sci-Fi · Adventure</span>

      </div>

      <p className="flex text-sm leading-7 text-[#D4D4D8] mb-8">Medical courier Bryan unwittingly finds himself fighting for survival as one fateful, horrifying night collapses around him in chaos.</p>
      
      <div className="flex w-85.5 h-12 gap-3">
        <Button variant="default" className="flex items-center w-43.5 h-12 border bg-[#82181A] text-[white]">Get tickets</Button>
        {/* <button className="flex items-center w-43.5 h-12 border border-[black] rounded-[10px] px-7.25 bg-[#82181A] text-[white]">Get tickets</button> */}
        <Button variant="default" className="w-34 h-12 border border-[#FFFFFF33] rounded-[10px] bg-[#FFFFFF0D] text-[white]">Browse lineup</Button>
        {/* <button className="w-34 h-12 border border-[#FFFFFF33] rounded-[10px] bg-[#FFFFFF0D] text-[white]">Browse lineup</button> */}
      </div>

    </div>
  );
};
