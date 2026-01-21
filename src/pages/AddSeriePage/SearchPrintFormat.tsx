import { useState } from "react";
import useDebounce from "@hooks/useDebounce";
import useSearchPrintFormats from "@hooks/useSearchPrintFormats";
import { SearchResults } from "@/types";
import { useSetRecoilState } from "recoil";
import { newSeriesAtom } from "@atoms/newSeries";

import SearchInput from "@components/SearchInput";

interface SearchPrintFormatProps {
  searchValue: string;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
}

const SearchPrintFormat = ({
  searchValue,
  setSearchValue,
}: SearchPrintFormatProps) => {
  const [isSelected, setIsSelected] = useState(false);
  const setNewSeries = useSetRecoilState(newSeriesAtom);

  const debouncedFormat = useDebounce(searchValue, 1000);

  const { data, loading } = useSearchPrintFormats(debouncedFormat);

  const handleSelect = (value: SearchResults) => {
    setSearchValue(value.name);
    setNewSeries((prev) => ({ ...prev, printFormatId: value.id }));
    setIsSelected(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    setNewSeries((prev) => ({ ...prev, printFormatId: "" }));
    setIsSelected(false);
  };

  return (
    <>
      <SearchInput
        id="search-print-format"
        label="Formato"
        value={searchValue}
        onChange={handleChange}
        onSelect={handleSelect}
        loading={loading && !isSelected}
        results={isSelected ? [] : data?.searchPrintFormats}
      />
    </>
  );
};

export default SearchPrintFormat;
