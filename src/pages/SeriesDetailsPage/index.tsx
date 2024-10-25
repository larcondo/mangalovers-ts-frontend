import "./index.css";
import { useLoaderData } from "react-router-dom";
import { SERIES_DETAILS } from "../../graphql/queries";
import { useQuery } from "@apollo/client";
import { Series, Volume } from "../../types";
import { useState } from "react";
import { SeriesDetailsResponse } from "../../graphql/types";

import CoverImage from "../../components/CoverImage";
import VolumeList from "../../components/VolumeList";
import AddVolumeForm from "../../components/AddVolumeForm";

interface SeriesDetailsParams {
  id: string;
}

const SeriesDetailsPage = () => {
  const { id } = useLoaderData() as SeriesDetailsParams;
  const [series, setSeries] = useState<Series | null>();
  const [volumes, setVolumes] = useState<Volume[] | null>(null);

  const result = useQuery<SeriesDetailsResponse>(SERIES_DETAILS, {
    variables: { seriesId: id },
    onError: err => console.log(err),
    onCompleted: (data) => {
      setSeries(data.seriesDetails);
      setVolumes(data.volumesBySeries);
    },
  });

  if (result.loading) return <p>Cargando...</p>

  return(
    <div>
      <h1>{ series ? series.name : "SeriesDetails Page" }</h1>

      { series &&
        <div className="flex-row series-layout">
          <div className="cover-section">
            { series.urlcover && <CoverImage url={series.urlcover} /> }
          </div>
          <div className="info-section">
            {/* <h1>{ series.name }</h1> */}
            <h2>Editorial: { series.publisher }</h2>
            <h3>Formato: { series.format }</h3>
            
            { series.volumeQty === 1
              ? <p>Tomo único</p>
              : <p>{ series.volumeQty } volumenes</p>
            }
            <p>Guion: { series.author.writer }</p>
            <p>Dibujo: { series.author.illustrator }</p>
          </div>
        </div>
      }

      <VolumeList volumes={volumes} />

      { series && <AddVolumeForm seriesId={series.id} onSuccess={setVolumes} /> }
    </div>
  )
}

export default SeriesDetailsPage;