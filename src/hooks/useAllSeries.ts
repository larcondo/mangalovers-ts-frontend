import { useQuery } from "@apollo/client";
import { ALL_SERIES } from "@graphql/queries";
import { AllSeriesResponse, AllSeriesVar } from "@graphql/types";

const useAllSeries = ({ page }: AllSeriesVar) => {
  const { data, loading, error } = useQuery<AllSeriesResponse, AllSeriesVar>(
    ALL_SERIES,
    {
      variables: { page },
      onError: (err) => console.log("useAllSeries:", err),
    }
  );

  return { data, loading, error };
};

export default useAllSeries;
