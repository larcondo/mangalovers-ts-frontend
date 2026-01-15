import { ApolloError, useQuery } from "@apollo/client";
import { USER_VOLUMES_BY_ID } from "@graphql/queries";
import { UserVolumesByIdResponse } from "@graphql/types";
import { useRecoilState } from "recoil";
import { userAtom } from "@atoms/user";

interface UserVolumesByIdVar {
  volumeId: string;
}

const useUserVolumeById = ({ volumeId }: UserVolumesByIdVar) => {
  const [user] = useRecoilState(userAtom);

  const handleError = (err: ApolloError) => console.log(err);

  const { data, loading, error } = useQuery<
    UserVolumesByIdResponse,
    UserVolumesByIdVar
  >(USER_VOLUMES_BY_ID, {
    skip: !user,
    variables: { volumeId },
    onError: handleError,
  });

  return { data, loading, error };
};

export default useUserVolumeById;
