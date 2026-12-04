import { Clock3 } from "lucide-react";

export const MovieCard = () => {
  return (

      <div className='min-h-88 min-w-41.25 max-h-[445.3px] max-w-[227.19px] flex flex-col rounded-[14px] border border-[#D6D3D1] mb-5 '>

        <div className='w-full min-h-[247.5px] rounded-[14px] overflow-hidden bg-[gray] mb-4 sm:h-[331.98px]'></div>
        <div className='w-full px-3'>
          <div className='h-6 flex items-center font-semibold leading-5.25 text-[#0A0A0A] mb-1'>Resident Evil</div>
          <div className='h-4 flex items-center text-xs leading-4 text-[#737373] mb-3'>Horror · Sci-Fi</div>
          <div className='h-[16.5px] flex items-center text-2.75 text-[#737373]'>
            <Clock3 className='w-3 h-3 text-[#737373] mr-1.75 '/>
            Daily · 10:00
          </div>
        </div>

      </div>
    
  )
}
