import "./index.css";
import VolumeCard from "../VolumeCard";
import { Volume } from "../../types";

interface VolumeListProps {
  volumes: Volume[] | null;
}

const VolumeList = ({ volumes }: VolumeListProps) => {

  // if (!volumes) return null
  if (!volumes || !volumes.length) return <p>No hay volumenes.</p>

  return(
    <div className='volume-list'>
      {
        volumes.map( v => (
          <VolumeCard key={v.id} volume={v} />
        ))
      }
    </div>
  )
}

export default VolumeList