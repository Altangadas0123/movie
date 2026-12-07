import { Footer } from "@/components/header&footer/footer";
import { Header } from "@/components/header&footer/header";
import { HeroSection } from "@/components/homePage/hero-section";
import { Movies } from "@/components/homePage/movies";

import { getNowPlayingMovies, requestMovieData } from "@/lib/tmdb";

const HomePage = async () => {
  const movies = await getNowPlayingMovies();

  const hero = movies[0];

  return (
    <div className="flex flex-col">
      <div className="flex flex-col sm:px-8">
        {hero && <HeroSection hero={hero} />}
      </div>
      <Movies movies={movies} />
    </div>

  );
};

export default HomePage;
