import useUserSeries from "@hooks/useUserSeries";

import PageContainer from "@components/PageContainer";
import UserMangaList from "@components/UserMangaList";

const UserSeriesPage = () => {
  const { data, loading } = useUserSeries();

  return (
    <PageContainer>
      <h1>Mis Mangas</h1>

      {loading && <p>Cargando...</p>}

      {!loading && data && (
        <div className="m0-auto">
          <UserMangaList series={data.userSeries} />
        </div>
      )}
    </PageContainer>
  );
};

export default UserSeriesPage;
