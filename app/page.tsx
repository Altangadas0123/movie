import { HeroSection } from "@/components/homePage/hero-section";
import { Movies } from "@/components/homePage/movies";

import { getNowPlayingMovies } from "@/lib/tmdb";
import { requestAuthorData } from "@/lib/tmdb";


const HomePage = async () => {
  const movies = await getNowPlayingMovies();

  const hero = movies[0];

  // const details = await requestAuthorData();
  // const credits = details.credits.cast;
  // const firstFive = credits.slice(0, 5);
  // const test = firstFive.map(a => a.name)
  // console.log(test);

  return (
    <div className="flex flex-col">
      <div className="flex flex-col sm:px-8">
        {<HeroSection hero={hero} />}
      </div>
    <Movies movies={movies}/>
    </div>

  );
};

export default HomePage;
