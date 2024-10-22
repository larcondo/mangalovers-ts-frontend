import { UserVolume } from "../../types"
import { useQuery } from "@apollo/client";
import { USER_VOLUMES } from "../../graphql/queries";
import { useState } from "react";

import UserVolumeList from "../../components/UserVolumeList";

interface UserVolumesResponse {
  userVolumes: UserVolume[];
}

const UserVolumesPage = () => {
  const [volumes, setVolumes] = useState<UserVolumesResponse | null>();

  const result = useQuery(USER_VOLUMES, {
    onError: (err) => console.log(err),
    onCompleted: (data: UserVolumesResponse) => {
      setVolumes(data);
    }
  });

  return(
    <div>
      <h1>UserVolumes Page</h1>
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