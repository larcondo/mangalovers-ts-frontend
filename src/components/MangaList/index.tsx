import "./index.css";
import { Series } from "../../types";
import MangaCard from "../MangaCard";

interface MangaListProps {
  series: Series[] | null;
  loading?: boolean;
}

const MangaList = ({ series, loading }: MangaListProps) => {
  if (!series) return null

  if (loading) return <p>Cargando series...</p>

  return(
    <div className="manga-list">
      {
        series.map( s => {
          return <MangaCard key={s.id} series={s} />
        })
      }
    </div>
  )
}

export default MangaList