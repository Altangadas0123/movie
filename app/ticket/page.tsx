import { Button } from '@/components/ui/button'
import React from 'react'

const ticket = () => {
  return (
    <div className='w-full h-fit flex justify-center'>
      <div className='w-88 h-207.75 border flex flex-col py-8'>

        <div className="h-6 flex items-center font-semibold text-xl text-[#FAFAFA] mb-5.5 ">Booking confirmed</div>

        <div className="h-146.75 w-full flex flex-col items-center mb-4 rounded-xl border overflow-hidden border-[#525252] bg-[#171717]">
          
          <div className='w-full flex flex-col'>

            <div className="w-full h-9 flex items-center justify-between pr-4 pl-5.75 bg-[#E5E5E5]">
              <p className="font-semibold text-sm text-[#171717]">▣  Box Office</p>
              <p className="text-xs text-[#171717]">ADMIT 2</p>
            </div>

            <div className="w-full flex items-center pl-4 py-4 gap-4">
              <div className="h-30 w-20 bg-[red]">drhr</div>
              <div className="">dgdgr</div>
            </div>

            <div className="w-full">loc</div>

            <div className="w-full">guestPriceEtc</div>

          </div>
          
          <div>QR</div>

          <p className='font-semibold text-xs text-[#FAFAFA]'>Scan at the entrance</p>
        </div>

        <div className="h-4.25 font-semibold text-sm text-[#FAFAFA] mb-1.25">Save your ticket before you leave.</div>

        <div className="flex text-sm text-[#A1A1A1] mb-3.75">Download it or take a screenshot with the QR code visible.</div>

        <div className="h-12 w-full flex justify-between items-center ">
          <Button className="w-61.75 h-full rounded-[7px] font-semibold text-sm bg-[#E5E5E5] text-[#171717]">↓   Download ticket</Button>
          <Button className="w-24.25 h-full rounded-[7px] font-semibold text-sm border border-[#525252] bg-[#FFFFFF0B] text-[#FAFAFA]">Share</Button>
        </div>

      </div>
    </div>
  )
}

export default ticket