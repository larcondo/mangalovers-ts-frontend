import "./index.css";
import { useLoaderData } from "react-router-dom";
import { useQuery, useMutation } from "@apollo/client";
import { useState } from "react";
import { useRecoilState } from "recoil";
import { userAtom } from "../../atoms/user";
import { VOLUME_DETAILS, VOLUME_DETAILS_WITH_AUTH, USER_SERIES } from "../../graphql/queries";
import { USER_ADD_VOLUME, USER_REMOVE_VOLUME, USER_TOGGLE_READ } from "../../graphql/mutations";
import { UserVolume, Volume } from "../../types";

import CoverImage from "../../components/CoverImage";
import ActionUserVolume from "./ActionUserVolume";

interface VolumeDetailsParams {
  id: string;
}

interface Response {
  volumeDetails: Volume;
}
interface ResponseWithAuth {
  userVolumes: UserVolume[];
  volumeDetails: Volume;
}

interface AddVolData {
  userAddVolume: UserVolume;
}

interface ToggleVolData {
  userToggleVolume: UserVolume;
}

const VolumeDetailsPage = () => {
  const [user] = useRecoilState(userAtom);
  const { id } = useLoaderData() as VolumeDetailsParams;
  const [volume, setVolume] = useState<Volume | null>(null);
  const [uVol, setUVol] = useState<UserVolume | null>(null);

  const result = useQuery(VOLUME_DETAILS, {
    variables: { volumeId: id },
    skip: user !== null,
    onError: err => console.log(err.message),
    onCompleted: (data: Response) => {
      setVolume(data.volumeDetails);
    },
  });

  const resultAuth = useQuery(VOLUME_DETAILS_WITH_AUTH, {
    variables: { volumeId: id },
    skip: !user,
    onError: err => console.log(err.message),
    onCompleted: (data: ResponseWithAuth) => {
      setVolume(data.volumeDetails);
      setUVol(data.userVolumes[0]);
    },
  });

  const [addVol, { loading: aLoading }] = useMutation(USER_ADD_VOLUME, {
    onError: (err) => console.log(err),
    onCompleted: (data: AddVolData) => {
      setUVol(data.userAddVolume);
    },
    refetchQueries: [VOLUME_DETAILS_WITH_AUTH, USER_SERIES],
  });

  const [remVol, { loading: rLoading }] = useMutation(USER_REMOVE_VOLUME, {
    onError: (err) => console.log(err),
    onCompleted: (data: string) => {
      console.log(data);
      setUVol(null);
    },
    refetchQueries: [VOLUME_DETAILS_WITH_AUTH, USER_SERIES],
  });

  const [toggleRead, { loading: tLoading }] = useMutation(USER_TOGGLE_READ, {
    onError: (err) => console.log(err),
    onCompleted: (data: ToggleVolData) => {
      setUVol(data.userToggleVolume);
    },
    refetchQueries: [VOLUME_DETAILS_WITH_AUTH],
  })

  const toggleWantIt = () => {
    if (!volume) return;
    if (!uVol) {
      console.log("por agregar...");
      addVol({ variables: { volumeId: volume.id } });
    } else {
      console.log("por quiter...");
      remVol({ variables: { volumeId: volume.id } });
    }
  };

  const toggleHasIt = () => {
    if (!volume) return;
    toggleRead({
      variables: { volumeId: volume.id },
    });
  };

  if (result.loading || resultAuth.loading) return <p>Cargando...</p>

  return(
    <div>
      <h1>Detalles del Volumen</h1>
      { volume &&
        <div className="flex-row volume-layout">
          <div className="cover-section">
            <CoverImage url={volume.urlcover} />
          </div>
          <div className="info-section">
            <h2>#{ volume.number} { volume.series.name }</h2>
            <h3>{ volume.title ?? "<No tiene título>" }</h3>
            <p>Editorial: { volume.series.publisher }</p>
            <p>Formato: { volume.series.format }</p>
            <p>{ volume.sinopsis ?? "<No tiene sinopsis>" }</p>
            { user &&
              <ActionUserVolume userVolume={uVol}
                tH={toggleHasIt}
                tW={toggleWantIt}
                loading={tLoading || aLoading || rLoading}
              />
            }
            { user && !uVol && <p>No lo tengo</p> }
            { uVol && <p>{ uVol.userHasIt ? "Leido" : "No leido" }</p> }
            { tLoading && <p>mutando...</p> }
            { aLoading && <p>agregando...</p> }
            { rLoading && <p>quitando...</p> }
          </div>
        </div>
      }
    </div>
  )
}

export default VolumeDetailsPage;