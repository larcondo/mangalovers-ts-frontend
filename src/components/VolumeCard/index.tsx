import "./index.css";
import { Link } from "react-router-dom";
import { Volume } from "@/types";
import CoverImage from "@components/CoverImage";

interface VolumeCardProps {
  volume: Volume;
  userHasIt?: boolean;
  userReadIt?: boolean;
}

const VolumeCard = ({
  volume,
  userHasIt = false,
  userReadIt = false,
}: VolumeCardProps) => {
  if (!volume) return null;

  return (
    <div className="volume-card">
      <Link to={`/volume/${volume.id}`}>
        <div
          className="volume-cover"
          vol-numb={`# ${volume.number}`}
          vol-title={volume.title ?? ""}
        >
          <CoverImage url={volume.urlCover} />
        </div>

        <p className="volume-card-header">{volume.series.name.toUpperCase()}</p>
      </Link>
      <div className="volume-card-state flex-column">
        {userHasIt && <p className="hasit">✓</p>}
        {userReadIt && <p className="readit">R</p>}
      </div>
    </div>
  );
};

export default VolumeCard;
