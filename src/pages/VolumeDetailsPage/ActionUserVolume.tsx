import ActionButton from "@components/ActionButton";
import { UserVolume } from "@/types";

interface ActionUserVolumeProps {
  userVolume: UserVolume | null;
  tH: () => void;
  tW: () => void;
  loading?: boolean;
}

const ActionUserVolume = ({
  userVolume,
  tH,
  tW,
  loading = false,
}: ActionUserVolumeProps) => {
  return (
    <div className="flex-row action-buttons-container">
      {!userVolume ? (
        <>
          <ActionButton onClick={tW} type="wanted" disabled={loading} />
          <ActionButton onClick={tH} type="readIt" disabled={loading} />
        </>
      ) : (
        <>
          <ActionButton active onClick={tW} type="wanted" disabled={loading} />
          {/* <ActionButton
            onClick={tH}
            active={userVolume.userHasIt}
            type="readIt"
            disabled={loading}
          /> */}
        </>
      )}
    </div>
  );
};

export default ActionUserVolume;
