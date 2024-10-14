import "./index.css";
import { Link } from "react-router-dom";
import { Volume } from "../../types";
import CoverImage from "../CoverImage";

interface VolumeCardProps {
  volume: Volume;
}

const VolumeCard = ({ volume }: VolumeCardProps) => {
  if (!volume) return null

  return(
    <div className='volume-card'>
      <Link to={`/volume/${volume.id}`}>
        <div className='volume-cover'
          vol-numb={`# ${volume.number}`}
          vol-title={volume.title ?? ""}
        >
          <CoverImage url={volume.urlcover} />
        </div>

        <p className='volume-card-header'>{ volume.series.name.toUpperCase() }</p>
      </Link>
    </div>
  )
}

export default VolumeCard