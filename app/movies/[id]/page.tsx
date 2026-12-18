import { DetailsHero } from "@/app/movies/[id]/components/details/detailsHero";
import { DetailsMain } from "@/app/movies/[id]/components/details/detailsMain";
import { HALLS, hallIds } from "@/constants/hall";
import { getMovieDetails } from "@/lib/tmdb";
import { requestAuthorData } from "@/lib/tmdb";

type DetailsPageProps = {
  params: Promise<{ id: string }>;
};

type HallId = (typeof hallIds)[number];

const isHallId = (value: unknown): value is HallId => typeof value === "string" && hallIds.includes(value as HallId);

const DetailsPage = async ({ params }: DetailsPageProps) => {
  const { id } = await params;
  const movie = await getMovieDetails(id);

  const details = await requestAuthorData(id);
  // const credits = details.credits.cast;
  // const firstFive = credits.slice(0, 5);
  // const test = firstFive.map(a => a.name)
  // console.log(test);

  if (!movie) {
    return <div>Киноны мэдээлэл олдсонгүй.</div>;
  }

  const hallId: HallId = isHallId(movie.hall) ? movie.hall : "A";
  const hallConfig = HALLS[hallId];

  return (
    <div className="relative">
      <DetailsHero movie={movie} details={details} />
      <DetailsMain movie={movie} hall={hallConfig} hallId={hallId} />
    </div>
  );
};

export default DetailsPage;
