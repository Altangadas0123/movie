import { ArrowLeft, Star, Clock3 } from "lucide-react";
import { Button } from "../../../../../components/ui/button";
import { GENRES } from "@/constants/genres";
import Link from "next/link";
import { Trailer } from "./components/Trailer";

type GenreItem = {
  id: number;
  name: string;
};

type CastMember = {
  name: string;
};

type Video = {
  key: string;
  name?: string;
  site?: string;
  type?: string;
  official?: boolean;
};

type DetailsHeroMovie = {
  id: number;
  title: string;
  backdrop_path?: string | null;
  poster_path?: string | null;
  overview?: string;
  vote_average?: number;
  genre_ids?: number[];
  genres?: GenreItem[];
  runtime?: number;
  hall?: string;
};

export type DetailsHeroData = {
  credits?: { cast?: CastMember[] };
  videos?: { results?: Video[] };
};

type DetailsHeroProps = {
  movie: DetailsHeroMovie;
  details?: DetailsHeroData;
};

export const DetailsHero = ({ movie, details }: DetailsHeroProps) => {
  const genreNames: string[] = Array.isArray(movie?.genres)
    ? movie.genres.map((g: GenreItem) => g.name).filter(Boolean)
    : Array.isArray(movie?.genre_ids)
      ? movie.genre_ids.map((id: number) => GENRES[id]).filter(Boolean)
      : [];

  const genres = genreNames.join(" · ");

  const credits = details?.credits?.cast ?? [];
  const firstFive = credits.slice(0, 5);
  const castNames = firstFive.map((actor: CastMember) => actor.name).join(" · ");

  return (
    <div
      style={{
        backgroundImage: movie.backdrop_path ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` : undefined,
      }}
      className="w-full py-10 px-5 flex flex-col gap-8 bg-cover bg-center bg-no-repeat sm:px-6 relative"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-linear-to-b from-zinc-950/80 via-zinc-950/40 to-zinc-950/95" />

      <Link className="z-10" href="/">
        <Button variant="default" className="flex w-fit bg-[#000000c0] hover:bg-[#2c2c2cc0] dark:bg-transparent dark:hover:bg-[#0e0e0ed0]">
          <ArrowLeft className="w-3.75 h-3.75 flex items-center justify-center text-[#9F9FA9]" />

          <p className="text-xs text-[#9F9FA9]">Back to movies</p>
        </Button>
      </Link>

      <div className="flex h-fit items-end gap-10 z-10">
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="hidden w-44 h-66 rounded-[14px] sm:flex " />

        <div className="w-full h-fit ">
          <div className="w-full h-fit pt-[15.5px] pb-3 ">
            <div className="w-[58.92px] h-5 rounded-full flex items-center justify-center gap-[2.83px] text-[10px] text-[white] border border-[#FFFFFF33] bg-[#070708] mb-[16.5px]">
              HALL {movie.hall}
            </div>

            <h1 className="font-black text-4xl tracking-[-0.9px] text-[white] sm:text-[60px]">{movie.title}</h1>

            <div className="flex mb-5 gap-3 flex-col sm:flex-row">
              <div className="flex gap-3 items-center">
                <div className="w-3.5 h-3.5 flex justify-center items-center">
                  <Star className="text-[#D4D4D8] w-3.5 h-3.5" />
                </div>

                <p className="text-xs text-[#D4D4D8]">{movie.vote_average?.toFixed(1)}</p>
                <p className=" w-1 h-4 text-xs text-[#52525C]">|</p>
                <div className=" text-xs w-3.5 h-3.5 flex justify-center items-center">
                  <Clock3 className="text-[#D4D4D8] w-3.5 h-3.5" />
                </div>

                <p className="text-xs text-[#D4D4D8]">{movie.runtime} min</p>

                <div></div>
              </div>

              <p className="text-xs text-[#D4D4D8]">{genres || "Төрөл тодорхойгүй"}</p>
            </div>

            <p className="text-sm text-[#D4D4D8] mb-5">{movie.overview}</p>

            <p className="text-sm text-[#D4D4D8] mb-5">
            <span className="text-[white] font-semibold">Starring {castNames}</span>
            </p>

            

            <Trailer
              title={movie.title}
              videos={details?.videos?.results}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// name · name · name · name · name