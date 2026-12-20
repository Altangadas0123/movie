import { cacheLife } from "next/cache";
import { hallIds, SHOWTIMES } from "@/constants/hall";
import type { Movie } from "@/types/movie";

const BASE = "https://api.themoviedb.org/3/movie";

const getApiKey = () => process.env.TMDB_API_KEY?.trim();

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

const tmdbFetch = async <T,>(url: string): Promise<T | undefined> => {
  try {
    const response = await fetch(url);
    if (!response.ok) return undefined;
    return await response.json();
  } catch (error) {
    console.log(error);
    return undefined;
  }
};

export const getNowPlayingMovies = async () => {
  "use cache";
  cacheLife("hours");

  const apiKey = getApiKey();
  if (!apiKey) return [];

  const data = await tmdbFetch<{ results: Movie[] }>(
    `${BASE}/now_playing?api_key=${apiKey}`
  );
  if (!data?.results) return [];

  return data.results.map((movie, index) => ({ ...movie, ...getSlot(index) }));
};

export const getMovieDetails = async (id: string) => {
  "use cache";
  cacheLife("hours");

  const apiKey = getApiKey();
  if (!apiKey) return undefined;

  const movie = await tmdbFetch<Movie>(`${BASE}/${id}?api_key=${apiKey}`);
  if (!movie) return undefined;

  const nowPlaying = await getNowPlayingMovies();
  const matched = nowPlaying.find((item) => String(item.id) === id);

  return { ...movie, hall: matched?.hall, time: matched?.time };
};

export const requestAuthorData = async <T,>(id: string): Promise<T | undefined> => {
  "use cache";
  cacheLife("hours");

  const apiKey = getApiKey();
  if (!apiKey) return undefined;

  return tmdbFetch<T>(
    `${BASE}/${id}?api_key=${apiKey}&append_to_response=videos,credits`
  );
};