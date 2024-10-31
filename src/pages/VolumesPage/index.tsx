import { ALL_VOLUMES } from "../../graphql/queries";
import { useQuery } from "@apollo/client";
import { useState } from "react";
import { Volume } from "../../types";
import { AllVolumesResponse } from "../../graphql/types";

import PageContainer from "../../components/PageContainer";
import VolumeList from "../../components/VolumeList";

const VolumesPage = () => {
  const [vols, setVols] = useState<Volume[] | null>(null);
  const [volQty, setVolQty] = useState<number | null>(null);

  const result = useQuery<AllVolumesResponse>(ALL_VOLUMES, {
    onError: (error) => console.log(error),
    onCompleted: (data) => {
      setVols(data.allVolumes);
      setVolQty(data.volumeQty);
    }
  });

  return(
    <PageContainer>
      <h1>Todos los volúmenes</h1>
      
      {
        result.loading
          ? <p>Cargando volumenes...</p>
          : <div>
            <h3>{ volQty } volúmenes</h3>
            <VolumeList volumes={vols} />
          </div>
      }

    </PageContainer>
  )
}

export default VolumesPage;