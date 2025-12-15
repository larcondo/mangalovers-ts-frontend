import "./index.css";
import { Link, useLoaderData } from "react-router-dom";
import { useQuery, useMutation } from "@apollo/client";
import { useState } from "react";
import { useRecoilState } from "recoil";
import { userAtom } from "@atoms/user";
import { VOLUME_DETAILS, USER_VOLUMES_BY_ID } from "@graphql/queries";
import {
  USER_ADD_VOLUME,
  USER_REMOVE_VOLUME,
  USER_TOGGLE_READ,
} from "@graphql/mutations";
import { UserVolume, Volume } from "@/types";
import {
  UserVolumesByIdResponse,
  VolumeDetailsResponse,
  UserAddVolumeResponse,
  UserRemoveVolumeResponse,
  UserToggleReadResponse,
} from "@graphql/types";
import { addUserVolumeToCache, removeUserVolumeToCache } from "./cache";

import PageContainer from "@components/PageContainer";
import CoverImage from "@components/CoverImage";
import ActionUserVolume from "./ActionUserVolume";

interface VolumeDetailsParams {
  id: string;
}

const VolumeDetailsPage = () => {
  const [user] = useRecoilState(userAtom);
  const { id } = useLoaderData() as VolumeDetailsParams;
  const [volume, setVolume] = useState<Volume | null>(null);
  const [uVol, setUVol] = useState<UserVolume | null>(null);

  const result = useQuery<VolumeDetailsResponse>(VOLUME_DETAILS, {
    variables: { volumeId: id },
    // skip: user !== null,
    onError: (err) => console.log(err.message),
    onCompleted: (data) => {
      setVolume(data.volumeDetails);
    },
  });

  const resultAuth = useQuery<UserVolumesByIdResponse>(USER_VOLUMES_BY_ID, {
    variables: { volumeId: id },
    skip: !user,
    onError: (err) => console.log(err.message),
    onCompleted: (data) => {
      setUVol(data.userVolumes[0]);
    },
  });

  const [addVol, { loading: aLoading }] = useMutation<UserAddVolumeResponse>(
    USER_ADD_VOLUME,
    {
      onError: (err) => console.log(err),
      onCompleted: (data) => {
        setUVol(data.userAddVolume);
      },
      update(cache, { data }) {
        if (data) {
          void addUserVolumeToCache(cache, data, id);
        }
      },
    }
  );

  const [remVol, { loading: rLoading }] = useMutation<UserRemoveVolumeResponse>(
    USER_REMOVE_VOLUME,
    {
      onError: (err) => console.log(err),
      onCompleted: (data) => {
        if (data) setUVol(null);
      },
      update(cache, { data }) {
        if (data) {
          void removeUserVolumeToCache(cache, data, id);
        }
      },
    }
  );

  const [toggleRead, { loading: tLoading }] =
    useMutation<UserToggleReadResponse>(USER_TOGGLE_READ, {
      onError: (err) => console.log(err),
      onCompleted: (data) => {
        setUVol(data.userToggleVolume);
      },
    });

  const toggleWantIt = () => {
    if (!volume) return;
    if (!uVol) {
      // console.log("por agregar...");
      addVol({ variables: { volumeId: volume.id } });
    } else {
      // console.log("por quiter...");
      remVol({ variables: { volumeId: volume.id } });
    }
  };

  const toggleHasIt = () => {
    if (!volume) return;
    toggleRead({
      variables: { volumeId: volume.id },
    });
  };

  if (result.loading || resultAuth.loading) return <p>Cargando...</p>;

  return (
    <PageContainer>
      <h1>Detalles del Volumen</h1>
      {volume && (
        <div className="flex-row volume-layout">
          <div className="cover-section">
            <CoverImage url={volume.urlCover} />
          </div>
          <div className="info-section">
            <h2>
              #{volume.number}{" "}
              <Link to={`/series/${volume.series.id}`}>
                {volume.series.name}
              </Link>
            </h2>
            <h3>{volume.title ?? "<No tiene título>"}</h3>
            <p>Editorial: {volume.series.publisher.name}</p>
            <p>Formato: {volume.series.printFormat.name}</p>
            {user && (
              <ActionUserVolume
                userVolume={uVol}
                tH={toggleHasIt}
                tW={toggleWantIt}
                loading={tLoading || aLoading || rLoading}
              />
            )}

            <p>{volume.synopsis ?? "<No tiene sinopsis>"}</p>
          </div>
        </div>
      )}
    </PageContainer>
  );
};

export default VolumeDetailsPage;
