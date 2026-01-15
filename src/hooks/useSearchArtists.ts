import { useQuery } from "@apollo/client";
import { SearchArtistsResponse, SearchVar } from "@graphql/types";
import { SEARCH_ARTISTS } from "@graphql/queries";

const useSearchArtists = (query: string) => {
  const { data, loading } = useQuery<SearchArtistsResponse, SearchVar>(
    SEARCH_ARTISTS,
    {
      variables: { query },
      skip: !query,
      onError: (err) => console.log("useSearchArtists:", err),
    }
  );

  return { data, loading };
};

export default useSearchArtists;
