import { Armchair } from "lucide-react"

export const ChooseYourShowtime = () => {
  return (
    <div className="w-full h-84 flex items-center justify-center rounded-[12px] p-6 dark:bg-[#0A0A0A]">
      <div className='w-full h-full border-dashed border border-[#383838] rounded-[8px] p-4 flex flex-col items-center justify-center gap-2 dark:border-[#E5E5E5]'>
        <Armchair className="w-[29.33px] h-[21.33px] text-[#A1A1A1]" />
        <p className="w-fit h-fit font-semibold text-base dark:text-[#FAFAFA]">First, choose your showtime.</p>
        <p className="w-fit h-fit text-sm text-[#A1A1A1]">Then make yourself comfortable.</p>
      </div>
    </div>
  )
}
