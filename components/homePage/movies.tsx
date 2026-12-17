"use client";
import { useState } from "react";
import type { Movie } from "@/types/movie";
import { MovieCard } from "./moviesComponents/movieCard";
import { MovieSearch } from "./moviesComponents/movieSearch";
import { MoviesFilter } from "./moviesComponents/moviesFilter";

type MoviesProps = {
  movies: Movie[];
};

export const Movies = ({ movies }: MoviesProps) => {
  const [selectedHall, setSelectedHall] = useState("All halls");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMovies = movies.filter((movie) => {
    const matchesHall =
      selectedHall === "All halls" || movie.hall === selectedHall;

    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesHall && matchesSearch;
  });
  // console.log(movies[0])

  return (
    <div className="h-fit w-full flex flex-col justify-between px-5 pt-12 gap-8 sm:px-8 ">

      <MovieSearch
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        movieCount={filteredMovies.length}
      />

      <MoviesFilter
        selectedHall={selectedHall}
        setSelectedHall={setSelectedHall}
      />

      <div className="grid grid-cols-2 gap-5 pb-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        <MovieCard movies={filteredMovies} />
      </div>

      {filteredMovies.length === 0 && (
        <p className="text-center text-[#737373] py-10">
          No movies found.
        </p>
      )}

    </div>
  );
};
