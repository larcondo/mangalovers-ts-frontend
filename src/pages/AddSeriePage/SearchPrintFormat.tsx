import { useState } from "react";
import useDebounce from "@hooks/useDebounce";
import useSearchPrintFormats from "@hooks/useSearchPrintFormats";
import { SearchResults } from "@/types";
import { useSetRecoilState } from "recoil";
import { newSeriesAtom } from "@atoms/newSeries";

import SearchInput from "@components/SearchInput";

const SearchPrintFormat = () => {
  const [searchFormat, setSearchFormat] = useState("");
  const [isSelected, setIsSelected] = useState(false);
  const setNewSeries = useSetRecoilState(newSeriesAtom);

  const debouncedFormat = useDebounce(searchFormat, 1000);

  const { data, loading } = useSearchPrintFormats(debouncedFormat);

  const handleSelect = (value: SearchResults) => {
    setSearchFormat(value.name);
    setNewSeries((prev) => ({ ...prev, printFormatId: value.id }));
    setIsSelected(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchFormat(e.target.value);
    setIsSelected(false);
  };

  return (
    <>
      <SearchInput
        id="search-print-format"
        label="Formato"
        value={searchFormat}
        onChange={handleChange}
        onSelect={handleSelect}
        loading={loading && !isSelected}
        results={isSelected ? [] : data?.searchPrintFormats}
      />
    </>
  );
};

export default SearchPrintFormat;
