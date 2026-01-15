import { SEARCH_PUBLISHERS } from "@/graphql/queries";
import { SearchPublishersResponse, SearchVar } from "@graphql/types";
import { useQuery } from "@apollo/client";

const useSearchPublishers = (query: string) => {
  const { data, loading } = useQuery<SearchPublishersResponse, SearchVar>(
    SEARCH_PUBLISHERS,
    {
      variables: { query },
      skip: !query,
      onError: (err) => console.log("useSearchPublishers:", err),
    }
  );

  return { data, loading };
};

export default useSearchPublishers;
