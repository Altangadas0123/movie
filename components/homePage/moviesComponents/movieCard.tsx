import { Clock3, Star } from "lucide-react";
import { GENRES } from "@/constants/genres";
import type { Movie } from "@/types/movie";
import Link from "next/link";

type MovieCardProps = {
  movies: Movie[];
};

export const MovieCard = ({ movies }: MovieCardProps) => {
  return (
    <>
      {movies.map((movie) => {
        const genres = movie.genre_ids
          .map((id) => GENRES[id])
          .filter(Boolean)
          .join(" · ");

        return (
          <Link key={movie.id} href={`/movies/${movie.id}`}>
            <div
              key={movie.id}
              className="group min-h-88 min-w-41.25 max-h-[445.3px] max-w-[227.19px] flex flex-col rounded-[14px] border border-[#D6D3D1] mb-5 dark:bg-[#171717] dark:border-[#525252] hover:border-black dark:hover:border-amber-50"
            >
              <div className="relative w-full min-h-[247.5px] rounded-[14px] overflow-hidden bg-gray-300 mb-4 sm:h-[331.98px]">
                {movie.poster_path && (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                )}
                <p className="absolute top-[15.5px] left-3 rounded-[10px] border border-[#FFFFFF33] px-2.25 py-0.8 bg-[#00000099] font-semibold text-[10px] text-[#FFFFFF]">HALL {movie.hall}</p>
              </div>

              <div className="w-full px-3">
                <div className="w-full min-h-6 font-semibold leading-5.25 text-[#0A0A0A] mb-1 wrap-break-word whitespace-normal dark:text-[#FAFAFA]">
                  {movie.title}
                </div>

                <div className="w-full min-h-4 text-xs leading-4 text-[#737373] mb-3 whitespace-normal wrap-break-word dark:text-[#A1A1A1]">
                  {genres}
                </div>

                <div className="h-[16.5px] flex items-center text-2.75 text-[#737373] mb-4 dark:text-[#A1A1A1]">
                  <Clock3 className="w-3 h-3 text-[#737373] mr-1.75 dark:text-[#A1A1A1]" />
                  Daily · {movie.time}
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </>
  );
};
