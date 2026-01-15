import "./index.css";
import { Link, useLoaderData } from "react-router-dom";
import useVolumeDetails from "@hooks/useVolumeDetails";

import PageContainer from "@components/PageContainer";
import CoverImage from "@components/CoverImage";
import UserVolumeSection from "./UserVolumeSection";

interface VolumeDetailsParams {
  id: string;
}

const VolumeDetailsPage = () => {
  const { id } = useLoaderData() as VolumeDetailsParams;
  const { data, loading, error } = useVolumeDetails({ volumeId: id });

  if (loading) return <p>Cargando...</p>;

  if (error)
    return (
      <p>Lo sentimos, hubo un error al obtener la información del volumen.</p>
    );

  const volume = data?.volumeDetails;

  return (
    <PageContainer>
      <h1>Detalles del Volumen</h1>
      {volume && (
        <div className="flex-row volume-layout">
          <div className="cover-section">
            <CoverImage url={volume.urlCover} />
          </div>
          <div className="info-section">
            <h2>
              #{volume.number}{" "}
              <Link to={`/series/${volume.series.id}`}>
                {volume.series.name}
              </Link>
            </h2>
            <h3>{volume.title ?? "<No tiene título>"}</h3>
            <p>Editorial: {volume.series.publisher.name}</p>
            <p>Formato: {volume.series.printFormat.name}</p>

            <p>{volume.synopsis ?? "<No tiene sinopsis>"}</p>

            <UserVolumeSection volumeId={id} />
          </div>
        </div>
      )}
    </PageContainer>
  );
};

export default VolumeDetailsPage;
