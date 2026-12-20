import { format } from "date-fns";
import Image from "next/image";

type TicketMovieProps = {
  title: string;
  posterPath?: string | null;
  date: string;
};

export const TicketMovie = ({ title, posterPath, date }: TicketMovieProps) => {
  const posterUrl = posterPath
    ? `https://image.tmdb.org/t/p/w500/${posterPath.replace(/^\/+/, "")}`
    : undefined;

  return (
    <div className="w-full flex items-center px-4 py-4 gap-4">
      <div className="relative h-30 w-20 shrink-0 rounded-md overflow-hidden bg-[#262626]">
        {posterUrl && (
          <Image
            src={posterUrl}
            alt={title}
            fill
            sizes="80px"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="font-semibold text-lg dark:text-[#FAFAFA] leading-tight">{title}</h2>
        <p className="text-sm text-[#A1A1A1]">{format(new Date(date), "EEE, MMM d")}</p>
      </div>
    </div>
  );
};