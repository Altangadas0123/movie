import { hallIds, SHOWTIMES } from "@/constants/hall";
import type { Movie } from "@/types/movie";
import { cache } from "react";

export const requestMovieData = async <T> (path: string): Promise<T | undefined> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;

    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`, { next: { revalidate: 3600 } });

    // TMDB олдохгүй id дээр 404 буцаадаг. Тэр үед undefined буцаана
    if (!response.ok) return undefined;

    return await response.json();
  } catch (error) {
    console.log(error);
    return undefined;
  }
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async() => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

  if (!movies?.results) {
    return [];
  }

  return movies.results.map((movie, index) => ({ ...movie, ...getSlot(index) }));
});

export const getMovieDetails = cache(async (id: string) => {
  const movie = await requestMovieData<Movie>(id);
  if (!movie) return undefined;

  const nowPlaying = await getNowPlayingMovies();
  const matched = nowPlaying.find((item) => String(item.id) === id);

  return {
    ...movie,
    hall: matched?.hall,
    time: matched?.time,
  };
});

export const requestAuthorData = async <T> (path: string): Promise<T | undefined> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;

    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}&append_to_response=videos,credits`, { next: { revalidate: 3600 } });

    if (!response.ok) return undefined;

    return await response.json();
  } catch (error) {
    console.log(error);
    return undefined;
  }
};

