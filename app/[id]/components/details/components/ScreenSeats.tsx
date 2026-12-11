import { Button } from "@/components/ui/button"; 

export const ScreenSeats = ({movie, hall, hallId}:any) => {
  // console.log(hall.rows)
  return (
    <div className='flex flex-col items-center w-141 h-[425.5px] space-y-2'>{
      Array.from({length: hall.rows},(_, index) => {
        const rowLabel = String.fromCharCode(65+index)
        return <div 
                  className='w-8 h-8 flex justify-center items-center gap-6 ' 
                  key={`row-${rowLabel}`} 
                  ><div className="w-3 h-3.75 text-[10px] flex justify-center items-center leading-3.25 text-[#A1A1A1]">{rowLabel}</div>
                  <div className=' flex border'>
                    {Array.from({length: hall.columns}, (_, columnIndex) => {


                      const seatId = rowLabel + (columnIndex + 1);
                      return <div className='' key={`rcolumn-${columnIndex}`}>
                        <Button className='w-8 h-8 flex justify-center p-t-2 p-b-[11px] border-[3px] border-[#29292B] rounded-t-[10px] rounded-b-[3px] bg-[#29292B] text-[10px] text-[#FAFAFA]' key={seatId}>{columnIndex}</Button>
                      </div>
                    })}
                  </div>

                  <div className="w-3 h-3.75 text-[10px] flex justify-center items-center leading-3.25 text-[#A1A1A1]">{rowLabel}</div>
                  
                </div>;
      })
      }</div>
  )
}
