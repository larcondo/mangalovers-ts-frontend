import { USER_SERIES } from "@graphql/queries";
import { UserSeriesResponse } from "@graphql/types";
import { ApolloError, useQuery } from "@apollo/client";
import { userAtom } from "@atoms/user";
import { useRecoilValue } from "recoil";

const useUserSeries = () => {
  const user = useRecoilValue(userAtom);

  const handleError = (err: ApolloError) => console.log(err);

  const { data, loading, error } = useQuery<UserSeriesResponse>(USER_SERIES, {
    skip: !user,
    onError: handleError,
  });

  return { data, loading, error };
};

export default useUserSeries;
