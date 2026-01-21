import { useState } from "react";
import useDebounce from "@hooks/useDebounce";
import useSearchPublishers from "@hooks/useSearchPublishers";
import { useSetRecoilState } from "recoil";
import { newSeriesAtom } from "@atoms/newSeries";

import SearchInput from "@components/SearchInput";
import { SearchResults } from "@/types";

interface SearchPublisherProps {
  searchValue: string;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
}

const SearchPublisher = ({
  searchValue,
  setSearchValue,
}: SearchPublisherProps) => {
  const [isSelected, setIsSelected] = useState(false);
  const setNewSeries = useSetRecoilState(newSeriesAtom);

  const debouncedPublisher = useDebounce(searchValue, 1000);

  const { data, loading } = useSearchPublishers(debouncedPublisher);

  const handleSelect = (value: SearchResults) => {
    setSearchValue(value.name);
    setNewSeries((prev) => ({ ...prev, publisherId: value.id }));
    setIsSelected(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    setNewSeries((prev) => ({ ...prev, publisherId: "" }));
    setIsSelected(false);
  };

  return (
    <>
      <SearchInput
        id="search-publisher"
        label="Editorial"
        value={searchValue}
        onChange={handleChange}
        onSelect={handleSelect}
        loading={loading && !isSelected}
        results={isSelected ? [] : data?.searchPublishers}
      />
    </>
  );
};

export default SearchPublisher;
