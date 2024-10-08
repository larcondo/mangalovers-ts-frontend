import { ALL_SERIES } from "../../graphql/queries";
import { useQuery } from "@apollo/client";
import { useState } from "react";
import { Series } from "../../types";

type SeriesBasic = Omit<Series, "author" | "urlcover" | "singleVolume" | "volumeQty">;

interface SeriesResp {
  seriesQty: number;
  allSeries: SeriesBasic[];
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
          : <div>
            { series && series.allSeries.map( s => {
              return <p key={s.id}>{ s.name } | { s.publisher }</p>
            })}
          </div>
      }

    </div>
  )
}

export default SeriesPage