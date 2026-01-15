import { useState } from "react";
import useDebounce from "@hooks/useDebounce";
import useSearchPublishers from "@hooks/useSearchPublishers";
import { useSetRecoilState } from "recoil";
import { newSeriesAtom } from "@atoms/newSeries";

import SearchInput from "@components/SearchInput";
import { SearchResults } from "@/types";

const SearchPublisher = () => {
  const [searchPublisher, setSearchPublisher] = useState("");
  const [isSelected, setIsSelected] = useState(false);
  const setNewSeries = useSetRecoilState(newSeriesAtom);

  const debouncedPublisher = useDebounce(searchPublisher, 1000);

  const { data, loading } = useSearchPublishers(debouncedPublisher);

  const handleSelect = (value: SearchResults) => {
    setSearchPublisher(value.name);
    setNewSeries((prev) => ({ ...prev, publisherId: value.id }));
    setIsSelected(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchPublisher(e.target.value);
    setIsSelected(false);
  };

  return (
    <>
      <SearchInput
        id="search-publisher"
        label="Editorial"
        value={searchPublisher}
        onChange={handleChange}
        onSelect={handleSelect}
        loading={loading && !isSelected}
        results={isSelected ? [] : data?.searchPublishers}
      />
    </>
  );
};

export default SearchPublisher;
