import { useQuery } from "@apollo/client";
import { SearchSeriesResponse, SearchVar } from "@graphql/types";
import { SEARCH_SERIES } from "@graphql/queries";

const useSearchSeries = (query: string) => {
  const { data, loading } = useQuery<SearchSeriesResponse, SearchVar>(
    SEARCH_SERIES,
    {
      variables: { query },
      skip: !query,
      onError: (err) => console.log("useSearchSeries:", err),
    },
  );

  return { data, loading };
};

export default useSearchSeries;
