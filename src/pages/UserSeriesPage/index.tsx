import { useQuery } from "@apollo/client";
import { USER_SERIES } from "../../graphql/queries";
import { UserSerie } from "../../types";
import { useState } from "react";

import UserMangaList from "../../components/UserMangaList";

interface UserSeriesResponse {
  userSeries: UserSerie[];
}

const UserSeriesPage = () => {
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
          { series && <UserMangaList series={series.userSeries} /> }
        </div>
      }
    </div>
  )
}

export default UserSeriesPage;