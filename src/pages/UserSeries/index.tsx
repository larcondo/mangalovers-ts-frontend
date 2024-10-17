import { useQuery } from "@apollo/client";
import { USER_SERIES } from "../../graphql/queries";
import { UserSerie } from "../../types";
import { useState } from "react";

import MangaCard from "../../components/MangaCard";

interface UserSeriesResponse {
  userSeries: UserSerie[];
}

const UserSeries = () => {
  const [series, setSeries] = useState<UserSeriesResponse | null>();

  const result = useQuery(USER_SERIES, {
    onError: (err) => console.log(err),
    onCompleted: (data: UserSeriesResponse) => {
      setSeries(data);
    }
  });

  return(
    <div>
      <h1>UserSeries Page</h1>

      { result.loading
        ? <p>Cargando...</p>
        : <div className="m0-auto">
          { series && <UserSeriesList series={series.userSeries} /> }
        </div>
      }
    </div>
  )
}

interface UserSeriesListProps {
  series: UserSerie[];
}

const UserSeriesList = ({ series }: UserSeriesListProps) => {
  if (!series) return null
  return(
    <div className="manga-list">
      { series.map(s => <MangaCard series={s.series} key={s.id} /> )}
    </div>
  )
}

export default UserSeries