import useUserVolumeById from "@hooks/useUserVolumeById";

interface UserVolumeSectionProps {
  volumeId: string;
}

const UserVolumeSection = ({ volumeId }: UserVolumeSectionProps) => {
  const { data, loading, error } = useUserVolumeById({ volumeId });

  if (error) return null;

  const selected = data && data.userVolumes.length > 0;

  return (
    <div>
      {loading && <p>Cargando...</p>}
      {selected && (
        <p
          style={{
            backgroundColor: "green",
            width: "fit-content",
            padding: "1ch 2ch",
            borderRadius: "4px",
          }}
        >
          Lo tienes!
        </p>
      )}
      {/* {!selected && <button>Agregar</button>} */}
    </div>
  );
};

export default UserVolumeSection;
