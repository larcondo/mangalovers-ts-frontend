import { ALL_SERIES } from "../../graphql/queries";
import { useQuery } from "@apollo/client";
import { useState } from "react";
import { Series } from "../../types";

import MangaList from "../../components/MangaList";

interface SeriesResp {
  seriesQty: number;
  allSeries: Series[];
}

const SeriesPage = () => {
  const [series, setSeries] = useState<Series[] | null>(null);
  const [quantity, setQuantity] = useState<number | null>(null);

  const result = useQuery(ALL_SERIES, {
    onError: (error) => {
      console.log(error);
    },
    onCompleted: (data: SeriesResp) => {
      setSeries(data.allSeries);
      setQuantity(data.seriesQty);
    }
  });

  return(
    <div>
      <h1>Series Page</h1>
      {
        result.loading
          ? <p>Cargando series...</p>
          : <div className="m0-auto">
            <h3>{ quantity } Series</h3>
            <MangaList series={series} />
          </div>
      }

    </div>
  )
}

export default SeriesPage