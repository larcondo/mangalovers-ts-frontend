import { useState } from "react";
import { useSetRecoilState } from "recoil";
import useDebounce from "@hooks/useDebounce";
import useSearchSeries from "@hooks/useSearchSeries";
import { SearchResults } from "@/types";
import { newVolumeAtom } from "@atoms/newVolume";

import SearchInput from "@components/SearchInput";

interface SearchSeriesProps {
  searchValue: string;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
}

const SearchSeries = ({ searchValue, setSearchValue }: SearchSeriesProps) => {
  const [isSelected, setIsSelected] = useState(false);
  const setNewVolume = useSetRecoilState(newVolumeAtom);

  const debouncedSeries = useDebounce(searchValue, 1000);

  const { data, loading } = useSearchSeries(debouncedSeries);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    setNewVolume((prev) => ({ ...prev, seriesId: "" }));
    setIsSelected(false);
  };

  const handleSelect = (value: SearchResults) => {
    setSearchValue(value.name);
    setNewVolume((prev) => ({
      ...prev,
      seriesId: value.id,
    }));
    setIsSelected(true);
  };

  return (
    <>
      <SearchInput
        id="search-series"
        label="Serie"
        value={searchValue}
        onChange={handleChange}
        onSelect={handleSelect}
        loading={loading && !isSelected}
        results={isSelected ? [] : data?.searchSeries}
      />
    </>
  );
};

export default SearchSeries;
