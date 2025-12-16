import { ApolloError, useQuery } from "@apollo/client";
import { useRecoilState } from "recoil";
import { USER_VOLUMES } from "@graphql/queries";
import { UserVolumesResponse } from "@graphql/types";
import { userAtom } from "@atoms/user";

interface UserVolumesVar {
  seriesId: string;
}

const useUserVolumes = ({ seriesId }: UserVolumesVar) => {
  const [user] = useRecoilState(userAtom);

  const handleError = (err: ApolloError) => console.log(err);

  const { data, loading, error } = useQuery<
    UserVolumesResponse,
    UserVolumesVar
  >(USER_VOLUMES, {
    skip: !user,
    variables: { seriesId },
    onError: handleError,
  });

  return { data, loading, error };
};

export default useUserVolumes;
