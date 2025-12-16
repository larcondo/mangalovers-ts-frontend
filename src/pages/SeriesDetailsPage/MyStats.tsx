import { Volume, UserVolume } from "@/types";

import StatValue from "@components/StatValue";

interface MyStatsProps {
  volumes: Volume[] | null;
  userVolumes: UserVolume[] | null;
}

const MyStats = ({ userVolumes, volumes }: MyStatsProps) => {
  if (!userVolumes || !volumes) return null;

  return (
    <div className="flex-row justify-evenly m0-auto" style={{ width: "400px" }}>
      <StatValue text="Total" value={volumes.length} />
      <StatValue text="Tengo" value={userVolumes.length} />
      {/* <StatValue
        text="Leídos"
        value={filteredVolumes.filter((v) => v.userHasIt).length}
      /> */}
    </div>
  );
};

export default MyStats;
