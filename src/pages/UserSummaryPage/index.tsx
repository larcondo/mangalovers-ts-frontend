import { useState } from "react";
import { useQuery } from "@apollo/client";
import { USER_SUMMARY } from "../../graphql/queries";
import { UserSummary } from "../../types";
import { UserSummaryResponse } from "../../graphql/types";

import UserMangaList from "../../components/UserMangaList";
import UserVolumeList from "../../components/UserVolumeList";

const UserSummaryPage = () => {
  const [summary, setSummary] = useState<UserSummary|null>(null);

  const result = useQuery<UserSummaryResponse>(USER_SUMMARY, {
    onError: (err) => console.log(err),
    onCompleted: (data) => {
      setSummary(data.userSummary);
    }
  });

  return(
    <div style={{ paddingBottom: "5em"}}>
      <h1 style={{ padding: "1em" }}>Mi colección</h1>

      { result.loading
          ? <p>Cargando...</p>
          : <div>
            { summary && <h3 className="flex-row justify-evenly"><span>{summary.seriesQty} series</span> <span>{ summary.volumeQty } volumenes</span></h3> }
            <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
              <h3 style={{ textAlign: "center", fontSize: "1.8em" }}>Series</h3>
              { summary && <UserMangaList series={summary.lastSeries} /> }
            </div>
            <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
              <h3 style={{ textAlign: "center", fontSize: "1.8em" }}>Volumenes</h3>
              { summary && <UserVolumeList volumes={summary.lastVolumes} /> }
            </div>
          </div>
      }

    </div>
  )
}

export default UserSummaryPage;