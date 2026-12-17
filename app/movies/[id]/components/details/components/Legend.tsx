import React from 'react'

export const Legend = () => {
  return (
    <>
      <div className="flex justify-center gap-5 mt-5 mb-4">

        <div className='flex h-[16.5px] gap-2 items-center'>
          <div className='w-3 h-3 rounded-lg bg-[#71717B4D]'></div>
          <span className='text-[11px] text-[#A1A1A1]'>Available</span>
        </div>

        <div className='flex h-[16.5px] gap-2 items-center'>
          <div className='w-3 h-3 rounded-lg bg-[#E5E5E5]'></div>
          <span className='text-[11px] text-[#A1A1A1]'>Selected</span>
        </div>

        <div className='flex h-[16.5px] gap-2 items-center'>
          <div className='w-3 h-3 rounded-lg bg-[#27272A]'></div>
          <span className='text-[11px] text-[#A1A1A1]'>Taken</span>
        </div>

        <div className='flex h-[16.5px] gap-2 items-center'>
          <div className='w-3 h-3 rounded-lg bg-[#FE9A0033] border border-[#E17100]'></div>
          <span className='text-[11px] text-[#A1A1A1]'>VIP · ₮ 40,000</span>
        </div>

      </div>

      <div className="w-fit h-fit justify-center items-center text-[10px] leading-3.25 text-[#A1A1A1]">96 seats · Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move between seats</div>
    </>
  )
}
