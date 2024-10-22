import { useState } from "react";
import { useQuery } from "@apollo/client";
import { USER_SUMMARY } from "../../graphql/queries";
import { UserSummary } from "../../types";

import UserMangaList from "../../components/UserMangaList";
import UserVolumeList from "../../components/UserVolumeList";

interface UserSummaryResponse {
  userSummary: UserSummary;
}

const UserSummaryPage = () => {
  const [summary, setSummary] = useState<UserSummary|null>(null);

  const result = useQuery(USER_SUMMARY, {
    onError: (err) => console.log(err),
    onCompleted: (data: UserSummaryResponse) => {
      setSummary(data.userSummary);
    }
  });

  return(
    <div>
      <h1>UserSummary Page</h1>

      { result.loading
          ? <p>Cargando...</p>
          : <div>
            { summary && <h3 className="flex-row justify-evenly"><span>{summary.seriesQty} series</span> <span>{ summary.volumeQty } volumenes</span></h3> }
            <h3 style={{ textAlign: "left" }}>Series</h3>
            { summary && <UserMangaList series={summary.lastSeries} /> }
            <h3 style={{ textAlign: "left" }}>Volumenes</h3>
            { summary && <UserVolumeList volumes={summary.lastVolumes} /> }
          </div>
      }

    </div>
  )
}

export default UserSummaryPage;