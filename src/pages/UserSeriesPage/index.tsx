import { useQuery } from "@apollo/client";
import { USER_SERIES } from "../../graphql/queries";
import { useState } from "react";
import { UserSeriesResponse } from "../../graphql/types";
import { UserSerie } from "../../types";

import PageContainer from "../../components/PageContainer";
import UserMangaList from "../../components/UserMangaList";

const UserSeriesPage = () => {
  const [series, setSeries] = useState<UserSerie[] | null>(null);

  const result = useQuery<UserSeriesResponse>(USER_SERIES, {
    onError: (err) => console.log(err),
    onCompleted: (data) => {
      setSeries(data.userSeries);
    }
  });

  return(
    <PageContainer>
      <h1>Mis Mangas</h1>

      { result.loading
        ? <p>Cargando...</p>
        : <div className="m0-auto">
          <UserMangaList series={series} />
        </div>
      }
    </PageContainer>
  )
}

export default UserSeriesPage;