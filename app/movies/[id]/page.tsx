import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DetailsHero } from "@/app/movies/[id]/components/details/detailsHero";
import type { DetailsHeroData } from "@/app/movies/[id]/components/details/detailsHero";
import { DetailsMain } from "@/app/movies/[id]/components/details/detailsMain";
import { HALLS, hallIds } from "@/constants/hall";
import { getMovieDetails, requestAuthorData } from "@/lib/tmdb";

type DetailsPageProps = {
  params: Promise<{ id: string }>;
};

type HallId = (typeof hallIds)[number];

const isHallId = (value: unknown): value is HallId =>
  typeof value === "string" && hallIds.includes(value as HallId);

const DetailsContent = async ({ params }: DetailsPageProps) => {
  const { id } = await params;
  const movie = await getMovieDetails(id);

  // Кино олдохгүй бол app/not-found.tsx харагдана
  if (!movie) notFound();

  const details = await requestAuthorData<DetailsHeroData>(id);

  const hallId: HallId = isHallId(movie.hall) ? movie.hall : "A";
  const hallConfig = HALLS[hallId];

  return (
    <div className="relative">
      <DetailsHero movie={movie} details={details} />
      <DetailsMain movie={movie} hall={hallConfig} hallId={hallId} />
    </div>
  );
};

const DetailsPage = ({ params }: DetailsPageProps) => (
  <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
    <DetailsContent params={params} />
  </Suspense>
);

export default DetailsPage;