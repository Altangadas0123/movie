import { SlidersHorizontal } from "lucide-react";
import { Button } from '@/components/ui/button'
import React from 'react'

export const MoviesFilter = () => {
  return (
    <div className='w-full h-fit flex flex-wrap gap-2 items-center'>
      <SlidersHorizontal className="w-4 h-4 mr-2 text-[#737373]"/>
      <Button variant="default" className='h-7 rounded-full'>All halls</Button>
      <Button variant="default" className='h-7 rounded-full bg-[white] font-medium text-[12.8px] leading-4.25 text-[#0A0A0A] border border-[#D6D3D1]'>Hall A</Button>
      <Button variant="default" className='h-7 rounded-full bg-[white] font-medium text-[12.8px] leading-4.25 text-[#0A0A0A] border border-[#D6D3D1]'>Hall A</Button>
      <Button variant="default" className='h-7 rounded-full bg-[white] font-medium text-[12.8px] leading-4.25 text-[#0A0A0A] border border-[#D6D3D1]'>Hall A</Button>
      <Button variant="default" className='h-7 rounded-full bg-[white] font-medium text-[12.8px] leading-4.25 text-[#0A0A0A] border border-[#D6D3D1]'>Hall A</Button>
      <Button variant="default" className='h-7 rounded-full bg-[white] font-medium text-[12.8px] leading-4.25 text-[#0A0A0A] border border-[#D6D3D1]'>Hall A</Button>
      <Button variant="default" className='h-7 rounded-full bg-[white] font-medium text-[12.8px] leading-4.25 text-[#0A0A0A] border border-[#D6D3D1]'>Hall A</Button>
    </div>
  )
}
