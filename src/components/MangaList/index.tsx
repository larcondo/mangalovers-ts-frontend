import style from "./index.module.css";
import { Series } from "@/types";
import MangaCard from "@components/MangaCard";

interface MangaListProps {
  series: Series[] | null;
  loading?: boolean;
}

const MangaList = ({ series, loading }: MangaListProps) => {
  if (!series) return null;

  if (loading) return <p>Cargando series...</p>;

  return (
    <div className={style.mangaList}>
      {series.map((s) => {
        return <MangaCard key={s.id} series={s} />;
      })}
    </div>
  );
};

export default MangaList;
