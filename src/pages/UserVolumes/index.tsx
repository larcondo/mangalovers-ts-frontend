import { UserVolume } from "../../types"
import { useQuery } from "@apollo/client";
import { USER_VOLUMES } from "../../graphql/queries";
import { useState } from "react";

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
      <p>Visible si usuario está logueado</p>

      { result.loading
        ? <p>Cargando...</p>
        : <div className="max-w-500 m0-auto">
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
    <ul>
      { volumes.map(v => <li key={v.id}>{ v.volume.series.name } | { v.volume.number } | { v.volume.title }</li> )}
    </ul>
  )
}


export default UserVolumes