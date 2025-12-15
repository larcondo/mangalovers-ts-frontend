import { Volume, UserVolume } from "@/types";

import StatValue from "@components/StatValue";

interface MyStatsProps {
  id: string | null;
  volumes: Volume[] | null;
  userVolumes: UserVolume[] | null;
}

const MyStats = ({ userVolumes, volumes, id }: MyStatsProps) => {
  if (!id) return null;
  if (!userVolumes || !volumes) return null;

  const filteredVolumes = userVolumes.filter((v) => v.volume.series.id === id);

  return (
    <div className="flex-row justify-evenly m0-auto" style={{ width: "400px" }}>
      <StatValue text="Total" value={volumes.length} />
      <StatValue text="Tengo" value={filteredVolumes.length} />
      {/* <StatValue
        text="Leídos"
        value={filteredVolumes.filter((v) => v.userHasIt).length}
      /> */}
    </div>
  );
};

export default MyStats;
