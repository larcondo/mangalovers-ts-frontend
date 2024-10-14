import { useQuery } from "@apollo/client";
import { USER_SERIES } from "../../graphql/queries";
import { UserSerie } from "../../types";
import { useState } from "react";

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
      <p>Visible si usuario está logueado</p>

      { result.loading
        ? <p>Cargando...</p>
        : <div className="max-w-500 m0-auto">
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
    <ul>
      { series.map(s => <li key={s.id}>{ s.series.name } - { s.series.publisher }</li> )}
    </ul>
  )
}

export default UserSeries