import { useState } from "react";
import useDebounce from "@hooks/useDebounce";
import useSearchArtists from "@hooks/useSearchArtists";
import { useSetRecoilState } from "recoil";
import { newSeriesAtom } from "@atoms/newSeries";
import { SearchResults } from "@/types";

import SearchInput from "@components/SearchInput";

interface SearchIlustratorProps {
  searchValue: string;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
}

const SearchIlustrator = ({
  searchValue,
  setSearchValue,
}: SearchIlustratorProps) => {
  const [isSelected, setIsSelected] = useState(false);
  const setNewSeries = useSetRecoilState(newSeriesAtom);

  const debouncedArtist = useDebounce(searchValue, 1000);

  const { data, loading } = useSearchArtists(debouncedArtist);

  const handleSelect = (value: SearchResults) => {
    setSearchValue(value.name);
    setNewSeries((prev) => ({ ...prev, illustratorId: value.id }));
    setIsSelected(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    setNewSeries((prev) => ({ ...prev, illustratorId: "" }));
    setIsSelected(false);
  };

  return (
    <>
      <SearchInput
        id="search-illustrator"
        label="Dibujo"
        value={searchValue}
        onChange={handleChange}
        onSelect={handleSelect}
        loading={loading && !isSelected}
        results={isSelected ? [] : data?.searchArtists}
      />
    </>
  );
};

export default SearchIlustrator;
