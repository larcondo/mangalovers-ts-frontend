import { useQuery } from "@apollo/client";
import { ALL_VOLUMES } from "@graphql/queries";
import { AllVolumesResponse } from "@graphql/types";

const useAllVolumes = () => {
  const { data, loading, error } = useQuery<AllVolumesResponse>(ALL_VOLUMES, {
    onError: (err) => console.log("useAllVolumes:", err),
  });

  return { data, loading, error };
};

export default useAllVolumes;
