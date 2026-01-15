import { useState } from "react";
import useDebounce from "@hooks/useDebounce";
import useSearchArtists from "@hooks/useSearchArtists";
import { useSetRecoilState } from "recoil";
import { newSeriesAtom } from "@atoms/newSeries";
import { SearchResults } from "@/types";

import SearchInput from "@components/SearchInput";

const SearchWriter = () => {
  const [searchArtist, setSearchArtist] = useState("");
  const [isSelected, setIsSelected] = useState(false);
  const setNewSeries = useSetRecoilState(newSeriesAtom);

  const debouncedArtist = useDebounce(searchArtist, 1000);

  const { data, loading } = useSearchArtists(debouncedArtist);

  const handleSelect = (value: SearchResults) => {
    setSearchArtist(value.name);
    setNewSeries((prev) => ({ ...prev, writerId: value.id }));
    setIsSelected(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchArtist(e.target.value);
    setIsSelected(false);
  };

  return (
    <>
      <SearchInput
        id="search-writer"
        label="Guión"
        value={searchArtist}
        onChange={handleChange}
        onSelect={handleSelect}
        loading={loading && !isSelected}
        results={isSelected ? [] : data?.searchArtists}
      />
    </>
  );
};

export default SearchWriter;
