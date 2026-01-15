import { ApolloError, useQuery } from "@apollo/client";
import { VOLUME_DETAILS } from "@graphql/queries";
import { VolumeDetailsResponse } from "@graphql/types";

interface VolumeDetailsVar {
  volumeId: string;
}

const useVolumeDetails = ({ volumeId }: VolumeDetailsVar) => {
  const handleError = (err: ApolloError) => console.log(err);

  const { data, loading, error } = useQuery<
    VolumeDetailsResponse,
    VolumeDetailsVar
  >(VOLUME_DETAILS, {
    variables: { volumeId },
    onError: handleError,
  });

  return { data, loading, error };
};

export default useVolumeDetails;
