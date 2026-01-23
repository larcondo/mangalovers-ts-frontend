import style from "./index.module.css";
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
    <div className={style.volumeCard}>
      <Link to={`/volume/${volume.id}`}>
        <div
          className={style.volumeCover}
          vol-numb={`# ${volume.number}`}
          vol-title={volume.title ?? ""}
        >
          <CoverImage url={volume.urlCover} />
        </div>

        <p className={style.volumeCardHeader}>
          {volume.series.name.toUpperCase()}
        </p>
      </Link>
      <div className={style.volumeCardState + " flex-column"}>
        {userHasIt && <p className={style.hasit}>✓</p>}
        {userReadIt && <p className={style.readit}>R</p>}
      </div>
    </div>
  );
};

export default VolumeCard;
