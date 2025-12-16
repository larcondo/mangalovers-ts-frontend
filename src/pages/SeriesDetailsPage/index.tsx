import "./index.css";
import { useLoaderData } from "react-router-dom";
import useSeriesDetails from "@hooks/useSeriesDetails";
import useUserVolumes from "@hooks/useUserVolumes";

import PageContainer from "@components/PageContainer";
import CoverImage from "@components/CoverImage";
import VolumeList from "@components/VolumeList";
import MyStats from "./MyStats";

interface SeriesDetailsParams {
  id: string;
}

const SeriesDetailsPage = () => {
  const { id } = useLoaderData() as SeriesDetailsParams;
  const { data, loading, error } = useSeriesDetails({ seriesId: id });
  const resultado = useUserVolumes({ seriesId: id });

  if (loading) return <p>Cargando...</p>;

  if (error)
    return (
      <p>Lo sentimos, hubo un error al obtener los detalles de la serie.</p>
    );

  const series = data?.seriesDetails;
  const volumes = data?.volumesBySeries;

  return (
    <PageContainer>
      <h1>{series ? series.name : "SeriesDetails Page"}</h1>

      {series && (
        <div className="flex-row series-layout">
          <div className="cover-section">
            {series.urlCover && <CoverImage url={series.urlCover} />}
          </div>
          <div className="info-section">
            <h2>Editorial: {series.publisher.name}</h2>
            <h3>Formato: {series.printFormat.name}</h3>

            {series.isSingleVolume && <p>Tomo único</p>}
            <p>Guion: {series.author.writer.name}</p>
            <p>Dibujo: {series.author.illustrator.name}</p>
          </div>
        </div>
      )}

      {volumes && !resultado.data && <VolumeList volumes={volumes} />}

      {volumes && resultado.data && (
        <>
          <MyStats userVolumes={resultado.data.userVolumes} volumes={volumes} />
          <VolumeList
            volumes={volumes}
            userVolumes={resultado.data.userVolumes}
          />
        </>
      )}
    </PageContainer>
  );
};

export default SeriesDetailsPage;
