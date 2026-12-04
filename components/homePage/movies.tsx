import { MovieCard } from "./moviesComponents/movieCard";
import { MovieSearch } from "./moviesComponents/movieSearch";
import { MoviesFilter } from "./moviesComponents/moviesFilter";

export const Movies = ({ movies }) => {
  return (
    <div className="h-fit w-full flex flex-col justify-between px-5 pt-12 gap-8 sm:px-8">
      <MovieSearch />

      <MoviesFilter />

      <div className="grid grid-cols-2 gap-5 pb-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
      </div>
    </div>
  );
};
