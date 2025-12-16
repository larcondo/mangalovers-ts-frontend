import "./index.css";
import { useState } from "react";
import useAllSeries from "@hooks/useAllSeries";

import PageContainer from "@components/PageContainer";
import MangaList from "@components/MangaList";
import PageSelector from "@components/PageSelector";

const SeriesPage = () => {
  const [page, setPage] = useState(1);
  const { data, loading, error } = useAllSeries({ page });

  const changePage = (p: number) => {
    setPage(p);
  };

  return (
    <PageContainer>
      <h1>Todos los mangas</h1>

      {loading && <div className="m0-auto">Cargando...</div>}

      {data && !error && (
        <div className="m0-auto">
          <h3 className="series-quantity">{data.seriesQty} Series</h3>
          <PageSelector
            pagination={data.seriesPagination}
            onClick={changePage}
          />
          <MangaList series={data.allSeries} loading={loading} />
        </div>
      )}
    </PageContainer>
  );
};

export default SeriesPage;
