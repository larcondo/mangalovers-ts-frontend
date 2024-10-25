import { ApolloCache } from "@apollo/client"
import { UserVolumesByIdResponse, UserVolumesResponse } from "../../graphql/types"
import { USER_VOLUMES, USER_VOLUMES_BY_ID } from "../../graphql/queries";
import { AddVolData, RemoveVolData } from "./index";

export const addUserVolumeToCache = (
  cache: ApolloCache<unknown>,
  data: AddVolData,
  id: string,
) => {

  const existing = cache.readQuery<UserVolumesResponse>({
    query: USER_VOLUMES,
    variables: { volumeId: "" },
  });

  if (existing) {
    const newUserVolumes = [...existing.userVolumes, data.userAddVolume];
    
    cache.writeQuery({
      query: USER_VOLUMES,
      variables: { volumeId: "" },
      data: {
        userVolumes: newUserVolumes,
      },
    });

    cache.writeQuery({
      query: USER_VOLUMES_BY_ID,
      variables: { volumeId: id },
      data: {
        userVolumes: [data.userAddVolume],
      },
    });
  }
}

export const removeUserVolumeToCache = (
  cache: ApolloCache<unknown>,
  data: RemoveVolData,
  id: string,
) => {

  const existing = cache.readQuery<UserVolumesResponse>({
    query: USER_VOLUMES,
    variables: { volumeId: "" },
  });

  if (existing) {
    const newUserVolumes = existing.userVolumes
      .filter(v => v.id !== data.userRemoveVolume)
    
    cache.writeQuery<UserVolumesResponse>({
      query: USER_VOLUMES,
      variables: { volumeId: "" },
      data: {
        userVolumes: newUserVolumes,
      },
    });

    cache.writeQuery<UserVolumesByIdResponse>({
      query: USER_VOLUMES_BY_ID,
      variables: { volumeId: id },
      data: {
        userVolumes: [],
      }
    })
  }
}