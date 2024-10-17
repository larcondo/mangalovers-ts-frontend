import { UserVolume } from "../../types"
import { useQuery } from "@apollo/client";
import { USER_VOLUMES } from "../../graphql/queries";
import { useState } from "react";

import VolumeCard from "../../components/VolumeCard";

interface UserVolumesResponse {
  userVolumes: UserVolume[];
}

const UserVolumes = () => {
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
          { volumes && <UserVolumesList volumes={volumes.userVolumes} /> }
        </div>
      }

    </div>
  )
}

interface UserVolumesListProps {
  volumes: UserVolume[];
}

const UserVolumesList = ({ volumes }: UserVolumesListProps) => {
  if (!volumes) return null
  return(
    <div className="volume-list">
      { volumes.map(v => <VolumeCard volume={v.volume} key={v.id} /> )}
    </div>
  )
}


export default UserVolumes