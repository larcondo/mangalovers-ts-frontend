import "./index.css";
import { useLoaderData } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { useState } from "react";
import { VOLUME_DETAILS } from "../../graphql/queries";
import { Volume } from "../../types";

import CoverImage from "../../components/CoverImage";

interface VolumeDetailsParams {
  id: string;
}

interface Response {
  volumeDetails: Volume;
}

const VolumeDetails = () => {
  const { id } = useLoaderData() as VolumeDetailsParams;
  const [volume, setVolume] = useState<Volume | null>(null);

  const result = useQuery(VOLUME_DETAILS, {
    variables: { volumeId: id },
    onError: err => console.log(err),
    onCompleted: (data: Response) => {
      setVolume(data.volumeDetails);
    },
  });

  if (result.loading) return <p>Cargando...</p>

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
          </div>
        </div>
      }
    </div>
  )
}

export default VolumeDetails