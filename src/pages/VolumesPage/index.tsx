import useAllVolumes from "@hooks/useAllVolumes";

import PageContainer from "@components/PageContainer";
import VolumeList from "@components/VolumeList";

const VolumesPage = () => {
  const { data, loading, error } = useAllVolumes();

  return (
    <PageContainer>
      <h1>Todos los volúmenes</h1>

      {loading && <p>Cargando volumenes...</p>}

      {error && <p>Lo sentimos, hubo un error al obtener los volumenes.</p>}

      {data && !error && (
        <div className="m0-auto">
          <h3>{data.volumeQty} volúmenes</h3>
          <VolumeList volumes={data.allVolumes} />
        </div>
      )}
    </PageContainer>
  );
};

export default VolumesPage;
