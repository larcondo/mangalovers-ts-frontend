import { useQuery } from "@apollo/client";
import { USER_VOLUMES } from "../../graphql/queries";
import { useState } from "react";
import { UserVolume } from "../../types";
import { UserVolumesResponse } from "../../graphql/types";

import PageContainer from "../../components/PageContainer";
import UserVolumeList from "../../components/UserVolumeList";

const UserVolumesPage = () => {
  const [volumes, setVolumes] = useState<UserVolume[] | null>(null);

  const result = useQuery<UserVolumesResponse>(USER_VOLUMES, {
    variables: { volumeId: "" },
    onError: (err) => console.log(err),
    onCompleted: (data) => {
      setVolumes(data.userVolumes);
    }
  });

  return(
    <PageContainer>
      
      <h1>Mis Volúmenes</h1>
      
      { result.loading
        ? <p>Cargando...</p>
        : <div className="m0-auto">
          <UserVolumeList volumes={volumes} />
        </div>
      }

    </PageContainer>
  )
}

export default UserVolumesPage;