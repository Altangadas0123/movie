import { Footer } from "@/components/header&footer/footer";
import { Header } from "@/components/header&footer/header";
import { HeroSection } from "@/components/homePage/hero-section";
import { Movies } from "@/components/homePage/movies";

import { getNowPlayingMovies, requestMovieData } from "@/lib/tmdb";

const homePage = async () => {
  const movies = await getNowPlayingMovies();

  const firstTitle = movies[0].original_title;
  const hero = movies[0];

  return (
    <div className="lg:max-w-360">
      <Header />

      <div className="flex flex-col">
        <div className="flex flex-col sm:px-8">
          <HeroSection hero={hero}/>
        </div>

        <Movies movies={movies} />
      </div>

      <Footer />
    </div>
  );
};

export default homePage;
