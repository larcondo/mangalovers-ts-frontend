import { useQuery } from "@apollo/client";
import { USER_SERIES } from "../../graphql/queries";
import { useState } from "react";
import { UserSeriesResponse } from "../../graphql/types";

import UserMangaList from "../../components/UserMangaList";

const UserSeriesPage = () => {
  const [series, setSeries] = useState<UserSeriesResponse | null>();

  const result = useQuery<UserSeriesResponse>(USER_SERIES, {
    onError: (err) => console.log(err),
    onCompleted: (data) => {
      setSeries(data);
    }
  });

  return(
    <div>
      <h1 style={{ padding: "1em 0 0 0"}}>Mis Mangas</h1>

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