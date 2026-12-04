import { cache } from "react";
import { requestMovieData } from "./tmdb";


// export const getFirstBackdropUrl = cache(async() => {
//   const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

//   if (!movies?.results) {
//     return [""];
//   }

//   const ImageBaseUrl = "https://image.tmdb.org/t/p/w1280"
//   const img = movies.results[0].backdrop_path;
//   const firstImg = `${ImageBaseUrl}${img}`

//   return firstImg
// }); 

// export const getFirstMovielTitle = cache(async(): Promise<string> => {
//   const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

//   if (!movies?.results) {
//     return "";
//   }

//   const title = movies.results[0].original_title
// ;

//   return title
// });



