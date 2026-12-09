import { DetailsHero } from "@/app/[id]/components/details/detailsHero";
import { DetailsMain } from "@/app/[id]/components/details/detailsMain";
import { getMovieDetails } from "@/lib/tmdb";

type DetailsPageProps = {
  params: Promise<{ id: string }>; 
};

const DetailsPage = async ({ params }: DetailsPageProps) => {



  const { id } = await params;
  const movie = await getMovieDetails(id);

  if (!movie) {
    return <div>Киноны мэдээлэл олдсонгүй.</div>;
  }


  
  return (
    <div className="">
      <DetailsHero movie={movie}/>
      <DetailsMain movie={movie}/>
    </div>
  );
};

export default DetailsPage;
