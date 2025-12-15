import "./index.css";
import { useState } from "react";
import { useQuery } from "@apollo/client";
import { USER_SUMMARY } from "@graphql/queries";
import { UserSummary } from "@/types";
import { UserSummaryResponse } from "@graphql/types";
import { Link } from "react-router-dom";

import PageContainer from "@components/PageContainer";
import UserMangaList from "@components/UserMangaList";
import UserVolumeList from "@components/UserVolumeList";
import StatValue from "@components/StatValue";

const UserSummaryPage = () => {
  const [summary, setSummary] = useState<UserSummary | null>(null);

  const result = useQuery<UserSummaryResponse>(USER_SUMMARY, {
    onError: (err) => console.log(err),
    onCompleted: (data) => {
      setSummary(data.userSummary);
    },
  });

  return (
    <PageContainer>
      <h1>Mi colección</h1>

      {result.loading ? (
        <p>Cargando...</p>
      ) : (
        <div className="user-summary-container">
          {summary && (
            <>
              <div className="flex-row justify-around stats-section">
                <StatValue text="Series" value={summary.seriesQty} />
                <StatValue text="Volumenes" value={summary.volumeQty} />
              </div>
              <section className="manga-section">
                <h3>Series</h3>
                <UserMangaList series={summary.lastSeries} />
                <Link to={"/user/series"} className="link">
                  Ver todas
                </Link>
              </section>
              <section className="volume-section">
                <h3>Volumenes</h3>
                <UserVolumeList volumes={summary.lastVolumes} />
                <Link to={"/user/volumes"} className="link">
                  Ver todos
                </Link>
              </section>
            </>
          )}
        </div>
      )}
    </PageContainer>
  );
};

export default UserSummaryPage;
