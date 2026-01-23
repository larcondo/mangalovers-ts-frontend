import style from "./index.module.css";
import { UserVolume } from "@/types";
import VolumeCard from "@components/VolumeCard";

interface UserVolumeListProps {
  volumes: UserVolume[] | null;
}

const UserVolumeList = ({ volumes }: UserVolumeListProps) => {
  if (!volumes || !volumes.length) return <NoVolumes />;

  return (
    <div className={style.volumeList}>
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
