import VolumeCard from "@components/VolumeCard";
import { UserVolume } from "@/types";

interface UserVolumeListProps {
  volumes: UserVolume[] | null;
}

const UserVolumeList = ({ volumes }: UserVolumeListProps) => {
  if (!volumes || !volumes.length) return <NoVolumes />;

  return (
    <div className="volume-list">
      {volumes.map((v) => (
        <VolumeCard key={v.id} volume={v.volume} />
      ))}
    </div>
  );
};

const NoVolumes = () => {
  return (
    <div className="" style={{ padding: "100px 0" }}>
      <p>No hay volúmenes.</p>
    </div>
  );
};

export default UserVolumeList;
