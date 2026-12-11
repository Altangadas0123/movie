import React from 'react'
import { ScreenSeats } from './ScreenSeats'

export const Hall = ({movie, hall, hallId}:any) => {
  // console.log(hall);
  return (
    <div className='w-176 h-[507.5px] flex flex-col items-center bg-[#171717]'>
      
      <div className=' w-[451.19px] h-[45.5px] rounded-[50%] border-t-2 border-[#FF6467]'></div>

      <ScreenSeats movie={movie} hall={hall} hallId={hallId}/>
      
    </div>
  )
}
