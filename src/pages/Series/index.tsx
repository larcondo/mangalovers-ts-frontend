import { ALL_SERIES } from "../../graphql/queries";
import { useQuery } from "@apollo/client";
import { useState } from "react";
import { Series } from "../../types";

import MangaList from "../../components/MangaList";

// type SeriesBasic = Omit<Series, "author" | "urlcover" | "singleVolume" | "volumeQty">;

interface SeriesResp {
  seriesQty: number;
  allSeries: Series[];
}

const SeriesPage = () => {
  const [series, setSeries] = useState<SeriesResp | null>();

  const result = useQuery(ALL_SERIES, {
    onError: (error) => {
      console.log(error);
    },
    onCompleted: (data: SeriesResp) => {
      setSeries(data);
    }
  });

  return(
    <div>
      <h1>Series Page</h1>
      {
        result.loading
          ? <p>Cargando series...</p>
          : <div className="m0-auto">
            <h3>{ series?.seriesQty } Series</h3>
            { series && <MangaList series={series.allSeries} /> }
            {/* { series && series.allSeries.map( s => {
              return <p key={s.id} style={{ display: "flex", justifyContent: "space-between" }}><span>{ s.name }</span><span>{ s.publisher }</span></p>
            })} */}
          </div>
      }

    </div>
  )
}

export default SeriesPage