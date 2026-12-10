import React from 'react'
import { ScreenSeats } from './ScreenSeats'

export const Hall = ({movie}:any) => {
  return (
    <div className='w-141 h-[425.5px] flex flex-col items-center bg-[grey]'>
      
      <div className=' w-[451.19px] h-[45.5px] rounded-[50%] border-t-2 border-[#FF6467]'></div>

      <ScreenSeats movie={movie} />
      
    </div>
  )
}
