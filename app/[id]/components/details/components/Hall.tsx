import React from 'react'
import { ScreenSeats } from './ScreenSeats'

export const Hall = ({movie, hall, hallId, toggleSeat, activeSeat}:any) => {
  // console.log(hall);
  return (
    <div className='w-176 h-[507.5px] flex flex-col justify-center items-center bg-[#171717]'>
      
      <div className=' w-[451.19px] h-[45.5px] rounded-[50%] border-t-2 border-[#FF6467]'></div>

      <ScreenSeats movie={movie} hall={hall} hallId={hallId} toggleSeat={toggleSeat} activeSeat={activeSeat}/>
      
    </div>
  )
}
