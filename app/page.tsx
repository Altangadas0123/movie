import { HeroSection } from "@/components/homePage/hero-section";
import { Movies } from "@/components/homePage/movies";

import { getNowPlayingMovies } from "@/lib/tmdb";


const HomePage = async () => {
  const movies = await getNowPlayingMovies();

  const hero = movies[0];

  return (
    <div className="flex flex-col px-8">
      <div className="flex flex-col">
        {<HeroSection hero={hero} />}
      </div>
    <Movies movies={movies}/>
    </div>

  );
};

export default HomePage;
