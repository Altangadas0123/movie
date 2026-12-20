import { Button } from '../ui/button';
import { Star, Armchair, ArrowRight, CalendarDays } from 'lucide-react';
import { GENRES } from '@/constants/genres';
import { Movie } from '@/types/movie';
import Link from 'next/link';

type HeroSectionProps = {
  hero?: Movie;
  onGetTickets?: () => void;
  onBrowseLineup?: () => void;
};



export const HeroSection = ({ hero, onGetTickets, onBrowseLineup,}: HeroSectionProps) => {
  if (!hero) {
    return (
      <section className="relative isolate overflow-hidden w-full rounded-[22px] bg-neutral-950 px-6 py-16 text-white sm:px-12 lg:max-w-7xl">
        <h1 className="text-3xl font-black tracking-[-0.04em]">Movies unavailable</h1>
        <p className="mt-3 text-sm text-[#D4D4D8]">
          Movie data could not be loaded. Please try again later.
        </p>
      </section>
    );
  }

  const genres = hero.genre_ids
    ?.map((id) => GENRES[id])
    .filter(Boolean)
    .join(' · ');

  return (
    <section
      style={{
        backgroundImage: hero.backdrop_path
          ? `url(https://image.tmdb.org/t/p/original${hero.backdrop_path})`
          : undefined,
      }}
      className="relative isolate overflow-hidden w-full bg-neutral-950 bg-cover bg-center bg-no-repeat px-6 pb-12 pt-14 sm:rounded-[22px] sm:px-12 sm:pt-28 sm:pb-16 lg:max-w-7xl"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-linear-to-b from-neutral-950/80 via-neutral-950/40 to-neutral-950/95" />

      <div className="relative z-10">
        <div className="flex items-center font-semibold text-xs leading-4 tracking-[1.2px] text-[#F5F5F4] mb-6">
          <span className="w-8 h-0.5 bg-white mr-2" />
          FEATURED SCREENING
        </div>

        <h1 className="font-black text-4xl sm:text-6xl lg:text-7xl tracking-[-0.04em] text-white mb-5">
          {hero.title}
        </h1>

        <div className="flex flex-wrap gap-3 items-center mb-5">
          <Star className="w-4 h-4 text-white shrink-0" />
          <span className="font-semibold text-sm text-white">
            {hero.vote_average?.toFixed(1)}
          </span>
          <span className="text-sm text-[#52525C]">|</span>
          <span className="text-sm text-[#D4D4D8]">{genres}</span>
        </div>

        <p className="text-sm leading-7 text-[#D4D4D8] max-w-2xl mb-8">{hero.overview}</p>

        <div className="flex flex-wrap items-center gap-3">

        <Link key={hero.id} href={`/movies/${hero.id}`}>
          <Button
            type="button"
            variant="default"
            onClick={onGetTickets}
            className="h-12 px-6 rounded-[10px] bg-[#82181A] hover:bg-[#991b1e] text-white cursor-pointer"
          >
          <Armchair />
            Get tickets
          <ArrowRight />
          </Button>
        </Link>

          <Button
            type="button"
            variant="outline"
            onClick={onBrowseLineup}
            className="h-12 px-5 rounded-[10px] border border-white/20 bg-white/5 hover:bg-white/15 text-white cursor-pointer"
          >
            <CalendarDays />
            Browse lineup
          </Button>
        </div>
      </div>
    </section>
  );
};