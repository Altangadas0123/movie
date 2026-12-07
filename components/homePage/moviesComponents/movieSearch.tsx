import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { SearchIcon } from "lucide-react";

type MovieSearchProps = {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  movieCount: number;
};

export const MovieSearch = ({ searchQuery, setSearchQuery, movieCount,
}: MovieSearchProps) => {
  return (
    <div className="w-full h-31.75 flex flex-col justify-between sm:flex-row sm:h-14.75 ">

      <div className="flex w-fit pb-5.5 items-center">

        <h2 className="h-9.75 flex items-center font-bold text-3xl leading-9.75 tracking-[-0.75px] text-[#0A0A0A] -translate-y-0.5 mr-[11.06px] sm:h-9 dark:text-[#FAFAFA]">
          Now showing
        </h2>

        <p className="flex text-sm leading-4.5 tracking-[-0.75px] text-[#737373]">
          {movieCount} movies
        </p>

      </div>

      <InputGroup className="h-11 rounded-full sm:w-72 dark:border-[#525252] dark:bg-[#151515]">

        <InputGroupInput 
          className="dark:text-[#A1A1A1]"
          id="inline-start-input"
          placeholder="Find your next movie…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <InputGroupAddon align="inline-start">
          <SearchIcon className="text-muted-foreground dark:text-[#A1A1A1]" />
        </InputGroupAddon>

      </InputGroup>

    </div>
  );
};
