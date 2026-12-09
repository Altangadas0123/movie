import { ArrowLeft, CalendarDays, Star, Clock3 } from "lucide-react";
import { Button } from "../../../../components/ui/button";

export const DetailsHero = ({movie}) => {
  return (
    <div className="w-full py-10 px-5 flex flex-col gap-8 bg-[#171717] sm:px-6">
      <div className="flex ">
        <ArrowLeft className="w-3.75 h-3.75 flex items-center justify-center text-[#9F9FA9]" />
        <p className="text-xs text-[#9F9FA9]">Back to movies</p>
      </div>

      <div className="flex h-fit items-end gap-10">
        <div className="hidden w-44 h-66 bg-[red] sm:flex "></div>

        <div className="w-full h-fit ">
          <div className="w-full h-fit pt-[15.5px] pb-3 ">
            <div className="w-[58.92px] h-5 rounded-full flex items-center justify-center gap-[2.83px] text-[10px] text-[white] border border-[#FFFFFF33] bg-[#070708] mb-[16.5px]">HALL A</div>

            <h1 className="font-black text-4xl tracking-[-0.9px] text-[white] sm:text-[60px]">Resident Evil</h1>

            <div className="flex mb-5 gap-3 flex-col sm:flex-row">
              <div className="flex gap-3 items-center">
                <div className="w-3.5 h-3.5 flex justify-center items-center">
                  <Star className="text-[#D4D4D8] w-3.5 h-3.5" />
                </div>

                <p className="text-xs text-[#D4D4D8]">7.5</p>
                <p className=" w-1 h-4 text-xs text-[#52525C]">|</p>
                <div className=" text-xs w-3.5 h-3.5 flex justify-center items-center">
                  <Clock3 className="text-[#D4D4D8] w-3.5 h-3.5" />
                </div>

                <p className="text-xs text-[#D4D4D8]">94 min</p>

                <div></div>
              </div>

              <p className="text-xs text-[#D4D4D8]">Horror · Science Fiction · Adventure</p>
            </div>

            <p className="text-sm text-[#D4D4D8] mb-5">Medical courier Bryan unwittingly finds himself fighting for survival as one fateful, horrifying night collapses around him in chaos.</p>

            <p className="text-sm text-[#D4D4D8] mb-5">
              <span className="text-[white] font-semibold">Starring</span> Austin Abrams · Paul Walter Hauser · Kali Reis · Zach Cherry · Johnno Wilson
            </p>

            <Button variant="default" className="rounded-[10px] border border-[#FFFFFF33] bg-[#FFFFFF0D]">
              <CalendarDays className="text-sm text-[#D4D4D8]" />
              Watch trailer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
