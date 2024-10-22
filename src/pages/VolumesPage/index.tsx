import { ALL_VOLUMES } from "../../graphql/queries";
import { useQuery } from "@apollo/client";
import { useState } from "react";
import { Volume } from "../../types";

import VolumeList from "../../components/VolumeList";

interface VolumesResp {
  volumeQty: number;
  allVolumes: Volume[];
}

const VolumesPage = () => {
  const [vols, setVols] = useState<Volume[] | null>(null);
  const [volQty, setVolQty] = useState<number | null>(null);

  const result = useQuery(ALL_VOLUMES, {
    onError: (error) => console.log(error),
    onCompleted: (data: VolumesResp) => {
      setVols(data.allVolumes);
      setVolQty(data.volumeQty);
    }
  });

  return(
    <div>
      <h1>VolumesPage Page</h1>
      {
        result.loading
          ? <p>Cargando volumenes...</p>
          : <div>
            <h3>{ volQty } volúmenes</h3>
            {/* { vols && vols.allVolumes.map( v => {
              return <p key={v.id}>{ v.series.name } | { v.number } | { v.title ?? "Sin titulo" }</p>
            })} */}
            <VolumeList volumes={vols} />
          </div>
      }
    </div>
  )
}

export default VolumesPage;