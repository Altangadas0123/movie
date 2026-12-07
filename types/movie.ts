export type TMDBMovie = {
  id: number;
  title: string;
  backdrop_path: string | null;
  poster_path: string | null;
  overview: string;
  vote_average: number;
  genre_ids: number[];
};

export type Movie = TMDBMovie & {
  hall: "A" | "B" | "C" | "D" | "E";
  time: string;
};