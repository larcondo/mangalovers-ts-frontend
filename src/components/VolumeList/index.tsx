import "./index.css";
import VolumeCard from "@components/VolumeCard";
import { UserVolume, Volume } from "@/types";

interface VolumeListProps {
  volumes: Volume[] | null;
  userVolumes?: UserVolume[];
}

const VolumeList = ({ volumes, userVolumes = [] }: VolumeListProps) => {
  // if (!volumes) return null
  if (!volumes || !volumes.length) return <NoVolumes />;

  return (
    <div className="volume-list">
      {volumes.map((v) => (
        <VolumeCard
          key={v.id}
          volume={v}
          userHasIt={userVolumes.some((e) => e.volume.id === v.id)}
          userReadIt={userVolumes.some((e) => e.volume.id === v.id && false)} // <--- TODO: actualizar
        />
      ))}
    </div>
  );
};

const NoVolumes = () => {
  return (
    <div
      className="flex-column"
      style={{ padding: "2em 0", maxWidth: "700px", margin: "2em auto" }}
    >
      <p>No hay volumenes.</p>
    </div>
  );
};

export default VolumeList;
