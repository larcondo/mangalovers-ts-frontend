import VolumeCard from "../VolumeCard";
import { UserVolume } from "../../types";

interface UserVolumeListProps {
  volumes: UserVolume[] | null;
}

const UserVolumeList = ({ volumes }: UserVolumeListProps) => {
  if (!volumes || !volumes.length) return <p>No hay volumenes.</p>

  return(
    <div className='volume-list'>
      { volumes.map( v => <VolumeCard key={v.id} volume={v.volume} /> ) }
    </div>
  )
}

export default UserVolumeList