import { Footer } from "@/components/header&footer/footer"
import { Header } from "@/components/header&footer/header"
import { HeroSection } from "@/components/homePage/hero-section"
import { Movies } from "@/components/homePage/movies"

import { getNowPlayingMovies, requestMovieData } from "@/lib/tmdb"


const homePage = async () => {
  const movies = await getNowPlayingMovies();

  console.log(movies);

  return (
    <div>
      <Header/>

      <div className='flex flex-col'>

        <div className='flex flex-col sm:px-8'><HeroSection /></div>

        <Movies/>

      </div>

      <Footer/>
    </div>
  )
}

export default homePage