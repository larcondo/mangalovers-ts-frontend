import { ALL_SERIES } from "../../graphql/queries";
import { useLazyQuery } from "@apollo/client";
import { useEffect, useState } from "react";
import { Pagination, Series } from "../../types";
import { AllSeriesResponse } from "../../graphql/types";

import MangaList from "../../components/MangaList";
import PageSelector from "../../components/PageSelector";

const SeriesPage = () => {
  const [series, setSeries] = useState<Series[] | null>(null);
  const [quantity, setQuantity] = useState<number | null>(null);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  const [getSeries, { loading }] = useLazyQuery<AllSeriesResponse>(ALL_SERIES, {
    variables: { page: 1 },
    onError: (error) => {
      console.log(error);
    },
    onCompleted: (data) => {
      setSeries(data.allSeries);
      setQuantity(data.seriesQty);
      setPagination(data.seriesPagination);
    }
  });

  useEffect(() => {
    getSeries({ variables: { page: 1 }});
  }, [getSeries]);

  const changePage = (p: number) => {
    getSeries({
      variables: { page: p },
    })
  }

  return(
    <div>
      <h1 style={{ padding: "1em 0 0 0" }}>Todos los mangas</h1>
      {
        loading
          ? <p>Cargando series...</p>
          : <div className="m0-auto">
            <h3 style={{ padding: "1em" }}>{ quantity } Series</h3>
            <PageSelector pagination={pagination} onClick={changePage} />
            <MangaList series={series} />
          </div>
      }

    </div>
  )
}

export default SeriesPage;