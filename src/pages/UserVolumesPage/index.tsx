import { useQuery } from "@apollo/client";
import { USER_VOLUMES } from "../../graphql/queries";
import { useState } from "react";
import { UserVolumesResponse } from "../../graphql/types";

import UserVolumeList from "../../components/UserVolumeList";

const UserVolumesPage = () => {
  const [volumes, setVolumes] = useState<UserVolumesResponse | null>();

  const result = useQuery<UserVolumesResponse>(USER_VOLUMES, {
    variables: { volumeId: "" },
    onError: (err) => console.log(err),
    onCompleted: (data) => {
      setVolumes(data);
    }
  });

  return(
    <div>
      <h1 style={{ padding: "1em 0 0 0" }}>Mis Volúmenes</h1>
      { result.loading
        ? <p>Cargando...</p>
        : <div className="m0-auto">
          { volumes && <UserVolumeList volumes={volumes.userVolumes} /> }
        </div>
      }

    </div>
  )
}

export default UserVolumesPage;