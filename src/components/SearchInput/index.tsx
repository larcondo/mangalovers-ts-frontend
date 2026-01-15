import "./index.css";
import { SearchResults } from "@/types";

import CircleLoader from "@components/CircleLoader/input";
import { useRef, useState } from "react";

interface SearchInputProps {
  id: string;
  label?: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onSelect: (value: SearchResults) => void;
  loading: boolean;
  results: SearchResults[] | undefined;
}

const SearchInput = ({
  id,
  label = "label",
  value,
  onChange,
  onSelect,
  loading,
  results,
}: SearchInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSelect = (r: SearchResults) => {
    onSelect(r);
    setIsFocused(false);
    inputRef.current?.blur();
  };

  return (
    <div className="search-input">
      <label htmlFor={id}>{label}</label>
      <input
        type="text"
        ref={inputRef}
        name={id}
        id={id}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoComplete="off"
      />
      <div className="loader">{loading && <CircleLoader />}</div>

      <div
        className="search-list-container"
        onMouseDown={(e) => e.preventDefault()}
      >
        {!loading && results && results.length > 0 && isFocused && (
          <ul className="search-list">
            {results.map((r) => (
              <li
                key={r.id}
                onClick={() => handleSelect(r)}
                className="search-item"
              >
                {r.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default SearchInput;
