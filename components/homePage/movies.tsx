
import { MovieCard } from "./moviesComponents/movieCard"
import { MovieSearch } from "./moviesComponents/movieSearch"
import { MoviesFilter } from "./moviesComponents/moviesFilter"

export const Movies = () => {
  return (
    <div className='h-fit w-full flex flex-col justify-between px-5 py-11.5 gap-8 sm:px-8'>
      <MovieSearch/>

      <MoviesFilter/>

      
      <MovieCard/>
      
    </div>
  )
}
