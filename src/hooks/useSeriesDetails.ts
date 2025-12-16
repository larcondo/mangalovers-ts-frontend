import { ApolloError, useQuery } from "@apollo/client";
import { SERIES_DETAILS } from "@/graphql/queries";
import { SeriesDetailsResponse } from "@graphql/types";

interface SeriesDetailsVar {
  seriesId: string;
}

const useSeriesDetails = ({ seriesId }: SeriesDetailsVar) => {
  const handleError = (err: ApolloError) => console.log(err);

  const { data, loading, error } = useQuery<
    SeriesDetailsResponse,
    SeriesDetailsVar
  >(SERIES_DETAILS, { variables: { seriesId }, onError: handleError });

  return { data, loading, error };
};

export default useSeriesDetails;
