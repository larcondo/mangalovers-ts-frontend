import { useQuery } from "@apollo/client";
import { SearchPrintFormatsResponse, SearchVar } from "@graphql/types";
import { SEARCH_PRINT_FORMATS } from "@graphql/queries";

const useSearchPrintFormats = (query: string) => {
  const { data, loading } = useQuery<SearchPrintFormatsResponse, SearchVar>(
    SEARCH_PRINT_FORMATS,
    {
      variables: { query },
      skip: !query,
      onError: (err) => console.log("useSearchPrintFormats:", err),
    }
  );

  return { data, loading };
};

export default useSearchPrintFormats;
