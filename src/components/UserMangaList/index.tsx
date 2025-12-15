import { UserSerie } from "@/types";
import MangaCard from "@components/MangaCard";

interface UserMangaListProps {
  series: UserSerie[] | null;
}

const UserMangaList = ({ series }: UserMangaListProps) => {
  if (!series || !series.length) return <NoMangas />;

  return (
    <div className="manga-list">
      {series.map((s) => (
        <MangaCard key={s.id} series={s.series} />
      ))}
    </div>
  );
};

const NoMangas = () => {
  return (
    <div className="" style={{ padding: "100px 0" }}>
      <p>No hay series/mangas.</p>
    </div>
  );
};

export default UserMangaList;
