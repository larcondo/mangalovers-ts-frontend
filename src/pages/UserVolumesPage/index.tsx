import useUserVolumes from "@hooks/useUserVolumes";

import PageContainer from "@components/PageContainer";
import UserVolumeList from "@components/UserVolumeList";

const UserVolumesPage = () => {
  const { data, loading } = useUserVolumes({ seriesId: "" });

  return (
    <PageContainer>
      <h1>Mis Volúmenes</h1>

      {loading && <p>Cargando...</p>}

      {!loading && data && (
        <div className="m0-auto">
          <UserVolumeList volumes={data.userVolumes} />
        </div>
      )}
    </PageContainer>
  );
};

export default UserVolumesPage;
