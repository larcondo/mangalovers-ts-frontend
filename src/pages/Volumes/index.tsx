import { ALL_VOLUMES } from "../../graphql/queries";
import { useQuery } from "@apollo/client";
import { useState } from "react";
import { VolumeSimple } from "../../types";

interface VolumesResp {
  volumeQty: number;
  allVolumes: VolumeSimple[];
}

const VolumesPage = () => {
  const [vols, setVols] = useState<VolumesResp | null>();

  const result = useQuery(ALL_VOLUMES, {
    onError: (error) => console.log(error),
    onCompleted: (data: VolumesResp) => {
      setVols(data);
    }
  });

  return(
    <div>
      <h1>VolumesPage Page</h1>
      {
        result.loading
          ? <p>Cargando volumenes...</p>
          : <div>
            { vols && vols.allVolumes.map( v => {
              return <p key={v.id}>{ v.series.name } | { v.number } | { v.title ?? "Sin titulo" }</p>
            })}
          </div>
      }
    </div>
  )
}

export default VolumesPage